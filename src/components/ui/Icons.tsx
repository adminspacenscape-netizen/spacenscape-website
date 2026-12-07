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

/** Official 4-color Google "G" mark for Google Reviews cards and badges. */
export function GoogleGIcon({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...rest}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

/** Filled 5-point star icon used in Google Review ratings and Local Guide badges. */
export function StarIcon({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} {...rest}>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 0 0 .95.69h4.171c.969 0 1.371 1.24.588 1.81l-3.374 2.452a1 1 0 0 0-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.374-2.452a1 1 0 0 0-1.175 0l-3.374 2.452c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 0 0-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.171a1 1 0 0 0 .95-.69l1.29-3.967Z" />
    </svg>
  );
}

export { FaWhatsapp as WhatsAppIcon, FaInstagram as InstagramIcon, FaFacebookF as FacebookIcon, FaYoutube as YouTubeIcon } from "react-icons/fa6";
