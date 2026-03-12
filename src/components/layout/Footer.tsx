import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-gold-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-xl tracking-[3px] text-gold font-normal mb-2">POPVENUE</h3>
            <p className="text-xs tracking-[2px] uppercase mb-4">Naples & Southwest Florida</p>
            <p className="text-sm leading-relaxed">
              The marketplace for short-term event and pop-up spaces in Naples, FL.
            </p>
          </div>

          {/* For Renters */}
          <div>
            <h4 className="text-sm font-semibold text-gold tracking-wider mb-4">FOR RENTERS</h4>
            <div className="space-y-2">
              <Link href="/search/" className="block text-sm hover:text-gold transition-colors">Browse Spaces</Link>
              <Link href="/how-it-works/" className="block text-sm hover:text-gold transition-colors">How It Works</Link>
              <Link href="/search/?type=luxury_home" className="block text-sm hover:text-gold transition-colors">Luxury Homes</Link>
              <Link href="/search/?type=vacant_retail" className="block text-sm hover:text-gold transition-colors">Retail Spaces</Link>
            </div>
          </div>

          {/* For Hosts */}
          <div>
            <h4 className="text-sm font-semibold text-gold tracking-wider mb-4">FOR HOSTS</h4>
            <div className="space-y-2">
              <Link href="/list-your-space/" className="block text-sm hover:text-gold transition-colors">List Your Space</Link>
              <Link href="/how-it-works/#hosts" className="block text-sm hover:text-gold transition-colors">Host Guide</Link>
              <Link href="/about/" className="block text-sm hover:text-gold transition-colors">About PopVenue</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gold tracking-wider mb-4">CONTACT</h4>
            <div className="space-y-2 text-sm">
              <p>Naples, Florida</p>
              <p>hello@popvenuenaples.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">&copy; {new Date().getFullYear()} PopVenue Naples. All rights reserved.</p>
          <div className="flex gap-6 text-xs">
            <Link href="/about/" className="hover:text-gold transition-colors">Privacy</Link>
            <Link href="/about/" className="hover:text-gold transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
