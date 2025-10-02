import Link from "next/link";

const footerLinks = [
  {
    title: "Services",
    items: [
      { label: "Strategy Sprint", href: "#services" },
      { label: "Web Design", href: "#services" },
      { label: "SEO & Local", href: "#capabilities" },
      { label: "Care Plans", href: "#services" }
    ]
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "#process" },
      { label: "Process", href: "#process" },
      { label: "Case Studies", href: "#work" },
      { label: "Testimonials", href: "#testimonials" }
    ]
  },
  {
    title: "Connect",
    items: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "Instagram", href: "https://www.instagram.com" },
      { label: "Newsletter", href: "#insights" },
      { label: "Email", href: "mailto:hello@fornixai.com" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 text-sm text-slate-300">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12 md:flex-row md:justify-between">
        <div className="max-w-sm space-y-4">
          <Link href="#" className="block text-lg font-semibold tracking-[0.2em] text-white">
            FORNIXAI
          </Link>
          <p className="text-sm leading-6 text-slate-400">
            FornixAI builds SEO-friendly websites and automation for small businesses who want more local customers without hiring a full-time marketing team.
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Crafted in 2025 · Serving clients worldwide
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3">
          {footerLinks.map((column) => (
            <div key={column.title}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                {column.title}
              </p>
              <ul className="space-y-3">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="transition-colors duration-200 hover:text-white"
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5 bg-black/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FornixAI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms
            </a>
            <a href="mailto:hello@fornixai.com" className="transition-colors hover:text-white">
              hello@fornixai.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
