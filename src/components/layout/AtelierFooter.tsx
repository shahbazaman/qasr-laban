import Link from 'next/link';
import { ArrowUpRight, Instagram, Phone, MapPin } from 'lucide-react';
import { FOOTER_LINKS, LEGAL_LINKS, SITE } from '@/data/site';
import { QasrEmblem } from '@/components/ui/QasrEmblem';

export function AtelierFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#f5f0e6]/14 bg-obsidian text-[#f5f0e6]">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1380px] px-5 pt-20 pb-12 md:px-10 md:pt-24">
        {/* Top invitation row */}
        <div className="flex flex-col justify-between gap-10 border-b border-[#f5f0e6]/14 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
              Late-Night Dessert Houses · Kerala &amp; Tamil Nadu
            </p>
            <h2 className="font-display-serif mt-4 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.98] font-normal text-[#f5f0e6]">
              Save room for <em className="text-gold">something cold</em> tonight.
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/stores"
              className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] text-obsidian uppercase transition-colors hover:bg-gold-bright"
            >
              <span>Locate a Lounge</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 border border-[#f5f0e6]/25 px-6 py-3.5 font-mono text-[11px] tracking-[0.14em] text-[#f5f0e6] uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Multi-column directory */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <QasrEmblem tone="gold" size="md" showWordmark />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-linen">
              Egyptian-inspired creamy milk puddings and viral Middle Eastern treats across 30+
              outlets. Available for dine-in, takeaway, Swiggy, and Zomato.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="border border-[#f5f0e6]/20 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
                Swiggy
              </span>
              <span className="border border-[#f5f0e6]/20 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-gold uppercase">
                Zomato
              </span>
              <span className="border border-[#f5f0e6]/20 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-linen uppercase">
                Dine-In · Takeaway
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">Explore</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#f5f0e6]/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/franchise"
                  className="text-[14px] text-[#f5f0e6]/80 transition-colors hover:text-gold"
                >
                  Franchise Partner
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
              Flagship Lounge (No. 01)
            </h3>
            <p className="mt-5 flex items-start gap-2.5 text-[14px] leading-relaxed text-[#f5f0e6]/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <span>
                Qasr Laban Kondotty
                <br />
                Bye-pass Road, Kondotty – 673638
                <br />
                <span className="font-mono text-[11px] text-linen">12:30 PM – 12:30 AM</span>
              </span>
            </p>
            <a
              href="https://www.google.com/search?kgmid=%2Fg%2F11ynqp130p"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-4 font-mono text-[10px] tracking-[0.16em] text-gold uppercase"
            >
              Directions to Kondotty
            </a>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">Connect</h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#f5f0e6]/85 transition-colors hover:text-gold"
                >
                  <Instagram className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <span>@qasr_laban (Official)</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramReelsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f5f0e6]/80 transition-colors hover:text-gold"
                >
                  Watch Reels →
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f5f0e6]/80 transition-colors hover:text-gold"
                >
                  WhatsApp Helpline
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[#f5f0e6]/80 transition-colors hover:text-gold"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Arabic watermark + legal strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden py-2 text-center font-display-serif text-[clamp(4rem,13vw,10rem)] leading-none text-[#f5f0e6]/[0.04]"
        >
          قصر لبن
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#f5f0e6]/12 pt-6 font-mono text-[10px] tracking-[0.14em] text-linen uppercase sm:flex-row sm:items-center">
          <p>{SITE.copyright}</p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-gold">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
