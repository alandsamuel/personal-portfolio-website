import type { ReactNode } from "react";
import { site } from "@/data/site";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "#contact" },
];

const Layout = ({ children }: { children: ReactNode }) => (
  <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="shell flex items-center justify-between py-4 text-ui font-semibold md:py-6">
      <a href="/" className="link py-2" aria-label={`${site.name}, home`}>
        <span className="hidden sm:inline">{site.name}</span><span className="sm:hidden">Aland</span>
      </a>
      <nav aria-label="Main">
        <ul className="flex gap-5 md:gap-8">
          {navItems.map(({ label, href }) => (
            <li key={label}><a href={href} className="link block py-2">{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>

    <main id="main" tabIndex={-1}>{children}</main>

    <footer id="contact" className="shell pb-8 pt-20 md:pt-32">
      <h2 className="text-title font-bold">Got something that needs fixing?</h2>
      <a href={`mailto:${site.email}`} className="link mt-5 inline-block break-all text-lead font-semibold underline">{site.email}</a>
      <div className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-ui text-soft md:mt-28">
        <p>Jakarta, Indonesia</p>
        <ul className="flex gap-6">
          {site.socials.map(({ label, href }) => (
            <li key={label}><a href={href} className="link block py-2 font-semibold text-ink">{label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  </>
);

export default Layout;
