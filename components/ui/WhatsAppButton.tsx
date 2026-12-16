import { AnchorHTMLAttributes } from 'react';
import { RiWhatsappLine } from 'react-icons/ri';
import { WHATSAPP_GENERAL } from '@/lib/siteLinks';

interface WhatsAppButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href?: string;
  label?: string;
  size?: 'sm' | 'md';
}

/**
 * WhatsApp-green button that opens the WhatsApp app with a prefilled message.
 * Dark text on #25D366 keeps strong contrast; min height 48px for touch.
 */
export default function WhatsAppButton({
  href = WHATSAPP_GENERAL,
  label = 'WhatsApp Us',
  size = 'md',
  className = '',
  ...rest
}: WhatsAppButtonProps) {
  const sizeClass = size === 'sm' ? 'px-4 py-2 text-sm' : 'px-6 py-3 text-base';
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-[#25D366] text-[#062b14] font-sans font-semibold hover:bg-[#1ebe5b] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-church-navy focus-visible:ring-offset-2 ${sizeClass} ${className}`}
      {...rest}
    >
      <RiWhatsappLine size={size === 'sm' ? 18 : 22} aria-hidden="true" />
      {label}
    </a>
  );
}
