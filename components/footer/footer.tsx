import Link from "next/link";
import Image from "next/image";
import { company } from "@/data/company";
import { footerLinks, paymentMethods } from "@/data/navigation";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-border bg-[#2c2a27] text-[#f7f3ec]">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <p className="font-serif text-3xl tracking-wide">R Northeast</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-[#c9c2b6]">Holdings LLC</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#c9c2b6]">{company.description}</p>
            <address className="mt-6 text-sm not-italic leading-relaxed text-[#c9c2b6]">
              {company.address.street}
              <br />
              {company.address.city}, {company.address.state} {company.address.zip}
              <br />
              <a href={`mailto:${company.email}`} className="mt-2 inline-block transition-colors hover:text-[#f7f3ec]">
                {company.email}
              </a>
            </address>
            <div className="mt-5 flex gap-4 text-xs uppercase tracking-[0.16em] text-[#c9c2b6]">
              <a href={company.social.instagram} aria-label="Instagram" className="hover:text-[#f7f3ec]">
                Instagram
              </a>
              <a href={company.social.facebook} aria-label="Facebook" className="hover:text-[#f7f3ec]">
                Facebook
              </a>
              <a href={company.social.pinterest} aria-label="Pinterest" className="hover:text-[#f7f3ec]">
                Pinterest
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f7f3ec]">Shop</h3>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#c9c2b6] transition-colors hover:text-[#f7f3ec]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f7f3ec]">Collections</h3>
            <ul className="space-y-2.5">
              {footerLinks.collections.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#c9c2b6] transition-colors hover:text-[#f7f3ec]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f7f3ec]">Customer</h3>
            <ul className="space-y-2.5">
              {footerLinks.customerCare.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#c9c2b6] transition-colors hover:text-[#f7f3ec]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f7f3ec]">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#c9c2b6] transition-colors hover:text-[#f7f3ec]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f7f3ec]">Legal</h3>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#c9c2b6] transition-colors hover:text-[#f7f3ec]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-[#c9c2b6]">{company.copyright}</p>
          <div className="flex items-center gap-2">
            {paymentMethods.map((method) => (
              <Image key={method.name} src={method.icon} alt={method.name} width={40} height={28} className="opacity-80" />
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
