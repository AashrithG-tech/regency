import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | The Regency PU College',
    description: 'The requested page could not be found on The Regency PU College website.',
  });

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#FBF6EF] px-4 pt-32 pb-20 text-center">
      <div className="max-w-xl border border-[#E5D9C8] bg-[#F3ECE1]/50 p-10 sm:p-14">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7F602A]">
          Error 404
        </span>
        <h1 className="mt-4 font-editorial text-5xl sm:text-6xl font-semibold text-[#702C3B]">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#594549]">
          The page you are looking for may have moved or is no longer available. Return to the
          homepage or explore our Science, Commerce, and Admissions sections.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#702C3B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            to="/course-offered/"
            className="inline-flex min-h-[46px] items-center border border-[#702C3B]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702C3B] hover:border-[#702C3B]"
          >
            Explore Programmes
          </Link>
        </div>
      </div>
    </section>
  );
}
