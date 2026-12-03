import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site, whatsappLink } from "@/lib/site";

/** Mobile: sticky Call / WhatsApp / Enquire bar. Desktop: floating WhatsApp button. Pure HTML/CSS, no JS. */
export function ContactDock() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-3 text-[0.8rem] font-semibold">
          <a href={`tel:${site.phones[0].tel}`} className="flex items-center justify-center gap-2 py-4">
            <PhoneIcon className="size-4" /> Call
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 border-x border-ink/10 py-4">
            <WhatsAppIcon className="size-4.5 text-[#1fa855]" /> WhatsApp
          </a>
          <Link href="/contact" className="flex items-center justify-center bg-ink py-4 text-paper">
            Get a quote
          </Link>
        </div>
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with Space N Scape on WhatsApp"
        title="Chat with us on WhatsApp"
        className="group fixed right-6 bottom-6 z-40 hidden h-14 items-center rounded-full bg-[#1fa855] px-3.5 text-white shadow-[0_18px_40px_-12px_rgba(31,168,85,0.6)] transition-[padding,background-color] duration-500 ease-out-expo hover:bg-[#15803d] hover:pr-6 lg:flex"
      >
        {/* 28px icon + 14px padding each side = a 56px circle at rest; the label slides out on hover */}
        <WhatsAppIcon className="size-7 shrink-0" />
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap opacity-0 transition-[max-width,margin,opacity] duration-500 ease-out-expo group-hover:ml-3 group-hover:max-w-32 group-hover:opacity-100">
          Chat with us
        </span>
      </a>
    </>
  );
}
