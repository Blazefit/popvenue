import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-normal text-navy tracking-wide mb-4">404</h1>
      <p className="text-sm text-gold-muted font-sans mb-6">Page not found.</p>
      <Link
        href="/"
        className="px-6 py-2.5 bg-navy text-gold text-sm font-sans rounded hover:bg-navy-light transition-colors tracking-wider"
      >
        Back to Home
      </Link>
    </div>
  );
}
