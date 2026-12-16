import Link from 'next/link';
import { RiMapPin2Line, RiTimeLine, RiChat3Line, RiDirectionLine, RiArrowRightLine } from 'react-icons/ri';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { MAPS_DIRECTIONS } from '@/lib/siteLinks';

const linkClass =
  'inline-flex items-center gap-1.5 min-h-[44px] font-sans font-medium text-church-navy hover:text-church-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-church-gold rounded';

export default function QuickInfoStrip() {
  return (
    <section aria-label="Location, service times and contact" className="bg-white border-b border-gray-100">
      <div className="container-base py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

          {/* Where */}
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-church-cream flex items-center justify-center shrink-0">
              <RiMapPin2Line size={22} className="text-church-gold" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-sans text-xs uppercase tracking-widest text-church-gold mb-1">Where</h2>
              <address className="font-sans text-church-navy not-italic font-medium leading-snug">
                Schulze-Delitzsch-Stra&szlig;e 30,<br />70565 Stuttgart (Vaihingen)
              </address>
              <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <RiDirectionLine size={18} aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>

          {/* When */}
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-church-cream flex items-center justify-center shrink-0">
              <RiTimeLine size={22} className="text-church-gold" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-sans text-xs uppercase tracking-widest text-church-gold mb-1">When</h2>
              <p className="font-sans text-church-navy font-medium leading-snug">
                Sunday Morning Service &middot; 10:30 AM
              </p>
              <Link href="/services" className={linkClass}>
                All service times
                <RiArrowRightLine size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-church-cream flex items-center justify-center shrink-0">
              <RiChat3Line size={22} className="text-church-gold" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-sans text-xs uppercase tracking-widest text-church-gold mb-2">Contact</h2>
              <WhatsAppButton size="sm" />
              <a
                href="mailto:victory.stuttgart@gmail.com"
                className={`${linkClass} block w-fit mt-1 text-sm break-all`}
              >
                victory.stuttgart@gmail.com
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
