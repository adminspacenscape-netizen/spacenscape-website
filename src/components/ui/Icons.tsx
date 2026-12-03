/**
 * Icon set: Phosphor (react-icons/pi) for interface icons, Font Awesome 6 for brand marks.
 * Imported per icon, so only the icons used end up in the bundle.
 */
import type { SVGProps } from "react";

export {
  PiArrowRight as ArrowRightIcon,
  PiArrowLeft as ArrowLeftIcon,
  PiArrowUpRight as ArrowUpRightIcon,
  PiCaretDown as CaretDownIcon,
  PiCheck as CheckIcon,
  PiMapPin as MapPinIcon,
  PiPhone as PhoneIcon,
  PiPlayFill as PlayIcon,
  PiPlus as PlusIcon,
} from "react-icons/pi";
/**
 * A heavier right arrow drawn as a stroked line with round caps and joins, so it stays
 * smooth at small sizes (Phosphor's Bold arrow is a filled outline with blunt ends).
 */
export function ArrowRightBoldIcon({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftBoldIcon({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>
      <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />
    </svg>
  );
}

export function PlusBoldIcon({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export { FaWhatsapp as WhatsAppIcon, FaInstagram as InstagramIcon, FaFacebookF as FacebookIcon, FaYoutube as YouTubeIcon } from "react-icons/fa6";
