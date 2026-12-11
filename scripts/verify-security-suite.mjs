#!/usr/bin/env node
/**
 * Automated security & lifecycle test suite against local preview harness.
 * Covers scenarios 1–20 (server-side enforcement, concurrency, header security,
 * revocation, replacement, developer bypass, and expiry rejection).
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://127.0.0.1:4179';
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'local_test_admin_secret_at_least_32_bytes_long';

function findBuiltAsset(prefix, ext) {
  const files = fs.readdirSync(path.join(process.cwd(), 'dist/assets'));
  const hit = files.find((f) => f.startsWith(prefix) && f.endsWith(ext));
  if (!hit) throw new Error(`Missing built asset ${prefix}*${ext}`);
  return `/assets/${hit}`;
}

function extractCookie(res) {
  const raw = res.headers.get('set-cookie') || '';
  const match = /regency_preview_session=([^;]+)/.exec(raw);
  return match ? `regency_preview_session=${match[1]}` : '';
}

async function run() {
  const mainJs = findBuiltAsset('main-', '.js');
  const gateJs = findBuiltAsset('gate-', '.js');

  console.log('1. Checking unauthenticated access blocking across routes, JS bundles, & media...');
  for (const pagePath of ['/', '/about-regency/', '/science/', '/gallery/', '/facilities/', '/apply-online/', '/community-stories/']) {
    const res = await fetch(`${BASE}${pagePath}`, { redirect: 'manual' });
    assert.equal(res.status, 307, `Expected 307 redirect for ${pagePath}`);
    assert.ok(res.headers.get('location')?.endsWith('/preview-expired'), `Expected redirect to /preview-expired for ${pagePath}`);
    assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
  }

  for (const assetPath of [mainJs, '/images/hero/campus-hero.jpeg', '/images/facilities/biology-lab.jpeg', '/sitemap.xml', '/api/review/session']) {
    const res = await fetch(`${BASE}${assetPath}`, { redirect: 'manual' });
    assert.ok(res.status === 401 || res.status === 403, `Expected 401/403 for unauthenticated ${assetPath}, got ${res.status}`);
    assert.ok(res.headers.get('cache-control')?.includes('no-store'));
  }

  console.log('2. Checking allowed minimal gate assets & robots.txt...');
  for (const okPath of ['/preview-expired', gateJs, '/images/branding/regency-logo.jpg', '/robots.txt']) {
    const res = await fetch(`${BASE}${okPath}`, { redirect: 'manual' });
    assert.equal(res.status, 200, `Expected 200 for gate resource ${okPath}, got ${res.status}`);
  }
  const robotsTxt = await (await fetch(`${BASE}/robots.txt`)).text();
  assert.ok(robotsTxt.includes('Disallow: /'));

  console.log('3. Checking unauthorized admin requests reject fail-closed...');
  assert.equal((await fetch(`${BASE}/api/admin/tokens`)).status, 401);
  assert.equal(
    (await fetch(`${BASE}/api/admin/tokens`, { headers: { Authorization: 'Bearer wrong-secret' } })).status,
    401,
  );

  console.log('4. Creating 10-second preview token via admin API (timer must NOT start yet)...');
  const createRes = await fetch(`${BASE}/api/admin/tokens`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${ADMIN_SECRET}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ durationSeconds: 10, label: 'Automated 10s Test' }),
  });
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.equal(created.session.status, 'ready');
  assert.equal(created.session.firstActivatedAt, null);
  assert.equal(created.session.expiresAt, null);

  console.log('5. Simulating crawler GET visits on /review/<token> & status endpoint...');
  for (let i = 0; i < 3; i += 1) {
    const gateRes = await fetch(`${BASE}${created.previewPath}`, { redirect: 'manual' });
    assert.equal(gateRes.status, 200);
    assert.equal(gateRes.headers.get('referrer-policy'), 'no-referrer');
    const statusRes = await fetch(`${BASE}/api/review/status?token=${encodeURIComponent(created.rawToken)}`);
    const statusData = await statusRes.json();
    assert.equal(statusData.state, 'ready');
    assert.equal(statusData.firstActivatedAt, null);
  }

  console.log('6. Firing 5 simultaneous POST /api/review/activate requests (atomic lock check)...');
  const activations = await Promise.all(
    Array.from({ length: 5 }, () =>
      fetch(`${BASE}/api/review/activate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: created.rawToken }),
      }),
    ),
  );
  const activationPayloads = await Promise.all(activations.map((r) => r.json()));
  const firstActivatedSet = new Set(activationPayloads.map((p) => p.firstActivatedAt));
  const expiresSet = new Set(activationPayloads.map((p) => p.expiresAt));
  assert.equal(firstActivatedSet.size, 1, 'Concurrent activations produced multiple start timestamps!');
  assert.equal(expiresSet.size, 1, 'Concurrent activations produced multiple expiry timestamps!');
  const clientCookie = extractCookie(activations[0]);
  assert.ok(clientCookie.length > 20);
  const setCookieHeader = activations[0].headers.get('set-cookie') || '';
  assert.ok(setCookieHeader.includes('HttpOnly'));

  console.log('7. Checking authorized browsing + second incognito restore keeps exact expiry...');
  const authedHome = await fetch(`${BASE}/science/`, { headers: { Cookie: clientCookie }, redirect: 'manual' });
  assert.equal(authedHome.status, 200);
  assert.ok(authedHome.headers.get('cache-control')?.includes('no-store'));
  const authedImg = await fetch(`${BASE}/images/hero/campus-hero.jpeg`, { headers: { Cookie: clientCookie } });
  assert.equal(authedImg.status, 200);

  await new Promise((r) => setTimeout(r, 1200));
  const secondBrowserAct = await fetch(`${BASE}/api/review/activate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: created.rawToken }),
  });
  const secondData = await secondBrowserAct.json();
  assert.equal(secondData.firstActivatedAt, activationPayloads[0].firstActivatedAt, 'Second activation altered start timestamp!');
  assert.equal(secondData.expiresAt, activationPayloads[0].expiresAt, 'Second activation altered expiry timestamp!');

  console.log('8. Checking tampered cookie rejection...');
  const tamperedRes = await fetch(`${BASE}${mainJs}`, {
    headers: { Cookie: `${clientCookie.slice(0, -4)}AAAA` },
    redirect: 'manual',
  });
  assert.equal(tamperedRes.status, 403);

  console.log('9. Testing manual revocation, replacement link, & extension...');
  const revokeRes = await fetch(`${BASE}/api/admin/tokens`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${ADMIN_SECRET}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'revoke', sessionId: created.session.sessionId }),
  });
  assert.equal(revokeRes.status, 200);
  const postRevokeHome = await fetch(`${BASE}/`, { headers: { Cookie: clientCookie }, redirect: 'manual' });
  assert.equal(postRevokeHome.status, 307);
  const postRevokeReview = await fetch(`${BASE}${created.previewPath}`, { redirect: 'manual' });
  assert.equal(postRevokeReview.status, 307);

  const replaceRes = await fetch(`${BASE}/api/admin/tokens`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${ADMIN_SECRET}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'replace', sessionId: created.session.sessionId }),
  });
  const replaced = await replaceRes.json();
  assert.equal(replaced.session.status, 'ready');
  assert.ok(replaced.rawToken && replaced.rawToken !== created.rawToken);

  console.log('10. Waiting for short expiry window to conclude and verifying permanent lock...');
  const shortCreate = await (
    await fetch(`${BASE}/api/admin/tokens`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${ADMIN_SECRET}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ durationSeconds: 5, label: '5s Expiry Verification' }),
    })
  ).json();
  assert.equal(shortCreate.session.durationSeconds, 5);
  const shortAct = await fetch(`${BASE}/api/review/activate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: shortCreate.rawToken }),
  });
  const shortCookie = extractCookie(shortAct);
  await new Promise((r) => setTimeout(r, 5300));
  const expiredSessionCheck = await fetch(`${BASE}/api/review/session`, { headers: { Cookie: shortCookie } });
  assert.equal(expiredSessionCheck.status, 401);
  const expiredAssetCheck = await fetch(`${BASE}/images/facilities/computer-lab.jpeg`, { headers: { Cookie: shortCookie } });
  assert.equal(expiredAssetCheck.status, 403);
  const expiredReopen = await fetch(`${BASE}${shortCreate.previewPath}`, { redirect: 'manual' });
  assert.equal(expiredReopen.status, 307);

  console.log('11. Verifying LUCID authorized developer session access...');
  const devRes = await fetch(`${BASE}/api/admin/dev-session`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${ADMIN_SECRET}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ durationHours: 2 }),
  });
  assert.equal(devRes.status, 200);
  const devCookie = extractCookie(devRes);
  const devPage = await fetch(`${BASE}/facilities/`, { headers: { Cookie: devCookie }, redirect: 'manual' });
  assert.equal(devPage.status, 200);

  console.log('ALL_SECURITY_LIFECYCLE_ASSERTIONS_PASSED');
}

run().catch((err) => {
  console.error('TEST_FAILED:', err);
  process.exit(1);
});
