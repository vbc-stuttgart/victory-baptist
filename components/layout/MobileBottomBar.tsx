import Link from 'next/link';
import { RiDirectionLine, RiTimeLine, RiWhatsappLine } from 'react-icons/ri';
import { MAPS_DIRECTIONS, WHATSAPP_GENERAL } from '@/lib/siteLinks';

/** Sticky thumb-friendly bar shown on mobile only (hidden from md up). */
export default function MobileBottomBar() {
  const item =
    'flex flex-1 flex-col items-center justify-center gap-0.5 min-h-[56px] font-sans text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-church-gold';
  return (
    <nav
      aria-label="Quick actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-2px_8px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex">
        <a
          href={MAPS_DIRECTIONS}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} text-church-navy`}
        >
          <RiDirectionLine size={22} aria-hidden="true" />
          Directions
        </a>
        <Link href="/services" className={`${item} text-church-navy border-x border-gray-200`}>
          <RiTimeLine size={22} aria-hidden="true" />
          Times
        </Link>
        <a
          href={WHATSAPP_GENERAL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} bg-[#25D366] text-[#062b14]`}
          aria-label="WhatsApp us"
        >
          <RiWhatsappLine size={22} aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
