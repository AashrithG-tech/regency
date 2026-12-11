#!/usr/bin/env node
/**
 * LUCID Developer CLI for managing Regency PU College client preview links.
 *
 * Usage:
 *   ADMIN_SECRET=<secret> PREVIEW_BASE_URL=https://regency-kappa.vercel.app node scripts/preview-admin.mjs <command> [options]
 *
 * Commands:
 *   create   [--minutes 60] [--seconds 3600] [--label "Client Review"]
 *   list     [--sessionId prv_...]
 *   extend   <sessionId> [--minutes 60] [--seconds 3600]
 *   revoke   <sessionId>
 *   replace  <sessionId>
 *   dev-url  [--hours 12]
 */

function parseArgs(argv) {
  const args = argv.slice(2);
  const command = args[0];
  const flags = {};
  const positionals = [];

  for (let i = 1; i < args.length; i += 1) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = args[i + 1];
      if (next && !next.startsWith('--')) {
        flags[key] = next;
        i += 1;
      } else {
        flags[key] = 'true';
      }
    } else {
      positionals.push(arg);
    }
  }
  return { command, flags, positionals };
}

async function main() {
  const { command, flags, positionals } = parseArgs(process.argv);
  const baseUrl = (flags.url || process.env.PREVIEW_BASE_URL || 'http://127.0.0.1:4179').replace(/\/$/, '');
  const adminSecret = process.env.ADMIN_SECRET?.trim();

  if (!command) {
    console.error(
      'Usage: node scripts/preview-admin.mjs <create|list|extend|revoke|replace|dev-url> [options]',
    );
    process.exit(1);
  }

  if (!adminSecret) {
    console.error('Error: ADMIN_SECRET environment variable is required.');
    process.exit(1);
  }

  const headers = {
    Authorization: `Bearer ${adminSecret}`,
    'Content-Type': 'application/json',
  };

  if (command === 'create') {
    const payload = {
      label: flags.label || 'Regency PU College Client Review',
    };
    if (flags.seconds) payload.durationSeconds = Number(flags.seconds);
    if (flags.minutes) payload.durationMinutes = Number(flags.minutes);

    const res = await fetch(`${baseUrl}/api/admin/tokens`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error('Failed:', data);
      process.exit(1);
    }
    console.log(
      JSON.stringify(
        {
          previewUrl: `${baseUrl}${data.previewPath}`,
          previewPath: data.previewPath,
          session: data.session,
        },
        null,
        2,
      ),
    );
    return;
  }

  if (command === 'list') {
    const qs = flags.sessionId ? `?sessionId=${encodeURIComponent(flags.sessionId)}` : '';
    const res = await fetch(`${baseUrl}/api/admin/tokens${qs}`, { headers });
    const data = await res.json();
    if (!res.ok) {
      console.error('Failed:', data);
      process.exit(1);
    }
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  if (command === 'extend' || command === 'revoke' || command === 'replace') {
    const sessionId = positionals[0] || flags.sessionId;
    if (!sessionId) {
      console.error(`Error: <sessionId> required for "${command}".`);
      process.exit(1);
    }
    const body = { action: command, sessionId };
    if (flags.minutes) body.extendMinutes = Number(flags.minutes);
    if (flags.seconds) body.extendSeconds = Number(flags.seconds);

    const res = await fetch(`${baseUrl}/api/admin/tokens`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error('Failed:', data);
      process.exit(1);
    }
    if (data.previewPath) {
      data.previewUrl = `${baseUrl}${data.previewPath}`;
    }
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  if (command === 'dev-url') {
    const hours = flags.hours ? Number(flags.hours) : 12;
    const res = await fetch(`${baseUrl}/api/admin/dev-session`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ durationHours: hours }),
    });
    const data = await res.json();
    const setCookie = res.headers.get('set-cookie');
    if (!res.ok) {
      console.error('Failed:', data);
      process.exit(1);
    }
    console.log(
      JSON.stringify(
        {
          ...data,
          cookieIssued: Boolean(setCookie),
        },
        null,
        2,
      ),
    );
    return;
  }

  console.error(`Unknown command: ${command}`);
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
