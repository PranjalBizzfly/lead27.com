"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type MotionValue } from "motion/react";
import type { MenuGroup, SiteMenu } from "@/content/menu";
import { MobileDrawer } from "@/components/MobileDrawer";
import { openBookDemo } from "@/lib/demo";
import { ABOUT_MENU } from "@/content/about-menu";
import { useMdSocials, useSiteContent, type MdLink } from "@/lib/master-dashboard";

const EASE = [0.22, 1, 0.36, 1] as const;

type Link = { label: string; href: string };
type Group = MenuGroup;

export const PRODUCT: Group = {
  label: "Product",
  href: "/product/features",
  children: [
    { label: "Features", href: "/product/features" },
    { label: "Workflow", href: "/product/workflow" },
    { label: "FAQ", href: "/product/faq" },
    { label: "Contact", href: "/product/contact" },
  ],
  featured: [],
  total: 4,
};

/** Pricing is its own top-level header item (not part of the Product dropdown). */
export const PRICING_HREF = "/product/pricing";

function buildSearchIndex(menu: SiteMenu) {
  const seen = new Set<string>();
  const out: (Link & { group: string })[] = [];
  for (const d of menu.sectionPages ?? menu.directory)
    for (const p of d.pages)
      if (!seen.has(p.href)) { seen.add(p.href); out.push({ label: p.label, href: p.href, group: d.label }); }
  return out;
}

// Shown when the search box is empty.
const START_HERE: (Link & { group: string })[] = [
  { label: "Features", href: "/product/features", group: "Product" },
  { label: "Workflow", href: "/product/workflow", group: "Product" },
  { label: "Pricing", href: "/product/pricing", group: "Product" },
  { label: "Fair Pricing", href: "/pricing/fair-price-guarantee", group: "Product" },
  { label: "FAQ", href: "/product/faq", group: "Product" },
  { label: "Contact", href: "/product/contact", group: "Product" },
  { label: "Site Map", href: "/site-map", group: "Company" },
];

const Chevron = ({ open }: { open?: boolean }) => (
  <svg className="hx-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : undefined }}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
const Sun = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);
const Moon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);


type MegaCol ={ title: string; href?: string; links: Link[]; more?: number };
function megaColumns(g: Group): MegaCol[] {
  const withPages = g.children.filter((c) => c.pages?.length);
  const plain = g.children.filter((c) => !c.pages?.length);
  const cols: MegaCol[] = withPages.map((c) => ({ title: c.label, href: c.href, links: c.pages!, more: (c.count ?? 0) > c.pages!.length ? c.count : undefined }));
  if (plain.length) cols.push({ title: withPages.length ? `More in ${g.label}` : g.label, href: g.href.startsWith("/#") ? undefined : g.href, links: plain });
  return cols;
}

const ICONS: [RegExp, string][] = [
  [/product|feature/i, "M4 4h16v16H4zM4 9h16M9 20V9"],
  [/conference|about|format|venue|zurich|edition|registration|attend/i, "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"],
  [/performance|possib/i, "M3 17l6-6 4 4 8-8M15 7h6v6"],
  [/transformation|capacity/i, "M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"],
  [/human|machine/i, "M9 3h6v4H9zM5 7h14v10H5zM9 11h.01M15 11h.01M9 21h6"],
  [/topic|theme/i, "M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"],
  [/speaker/i, "M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3zM19 11a7 7 0 0 1-14 0M12 18v4"],
  [/session|presentation/i, "M3 4h18v12H3zM8 20h8M12 16v4"],
  [/workshop|program/i, "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"],
  [/community|network/i, "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"],
  [/partner|sponsor/i, "M11 17l2 2a1 1 0 0 0 3-3M14 14l2.5 2.5a1 1 0 0 0 3-3l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1 1 0 0 1-3-3l2.8-2.8a5 5 0 0 1 6 .7L21 7M3 11l7 7"],
  [/board/i, "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6"],
  [/hall|fame/i, "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"],
  [/gallery|archive/i, "M3 5h18v14H3zM3 15l5-5 5 5 3-3 5 5M15 9h.01"],
  [/insight|perspective/i, "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"],
  [/resource|guide/i, "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM20 17v4H6.5"],
];
function SectionIcon({ name }: { name: string }) {
  const d = ICONS.find(([re]) => re.test(name))?.[1] ?? "M4 6h16M4 12h16M4 18h10";
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function SearchPalette({ open, onClose, go, index }: { open: boolean; onClose: () => void; go: (url: string) => void; index: (Link & { group: string })[] }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const term = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (!term) return START_HERE;
    const words = term.split(/\s+/);
    return index.filter((r) => words.every((w) => (r.label + " " + r.group).toLowerCase().includes(w))).slice(0, 40);
  }, [term, index]);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const esc = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => { clearTimeout(t); document.removeEventListener("keydown", esc); };
  }, [open, onClose]);
  const pick = (href: string) => {
    onClose();
    setQ("");
    setSel(0);
    go(href);
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="hx-palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} onMouseDown={onClose}>
          <motion.div
            role="dialog"
            aria-label="Search pages"
            className="hx-palette"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="hx-palette-input">
              <SearchIcon />
              <input
                ref={inputRef}
                value={q}
                placeholder="Search features, guides, pages…"
                aria-label="Search pages"
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onClose();
                  else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSel((s) => Math.min(s + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSel((s) => Math.max(s - 1, 0));
                  } else if (e.key === "Enter" && results[sel]) pick(results[sel].href);
                }}
              />
              <button type="button" className="hx-palette-close" onClick={onClose} aria-label="Close search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
              <kbd>Esc</kbd>
            </div>
            <div className="hx-palette-body">
              <p className="hx-palette-kicker">{term ? `${results.length}${results.length === 40 ? "+" : ""} results` : "Start here"}</p>
              <ul className="hx-palette-list">
                {results.length === 0 && <li className="hx-palette-empty">No pages found for “{q.trim()}”</li>}
                {results.map((r, i) => (
                  <li key={r.group + r.href + r.label}>
                    <button type="button" data-sel={i === sel} onMouseEnter={() => setSel(i)} onClick={() => pick(r.href)}>
                      <span>{r.label}</span>
                      {term ? <small>{r.group}</small> : <Arrow />}
                    </button>
                  </li>
                ))}
              </ul>
              {!term && <p className="hx-palette-hint">Type to search every page on the site. Use ↑ ↓ to move, Enter to open.</p>}
            </div>
            <button type="button" className="hx-palette-foot" onClick={() => pick("/site-map")}>
              <span className="hx-palette-foot-l">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                Explore All Pages
              </span>
              <span className="hx-palette-foot-r">{index.length} Pages <Arrow /></span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function LandingHeader({
  theme,
  toggleTheme,
  active,
  scrolled,
  progress,
  go,
  onHome,
  onLogin,
  onCta,
  menu: siteMenu,
  pathname: pathnameProp,
}: {
  menu: SiteMenu;
  pathname?: string;
  theme: "dark" | "light";
  toggleTheme: () => void;
  active: string;
  scrolled: boolean;
  progress: MotionValue<number>;
  go: (url: string) => void;
  onHome: () => void;
  onLogin: () => void;
  onCta: () => void;
}) {
  const routePath = usePathname();
  const pathname = pathnameProp ?? (routePath && routePath !== "/" ? routePath : undefined);
  const [dropdown, setDropdown] = useState<string | null>(null);
  // Dropdowns open centred under their own nav item. If centring would push a wide one past the screen edge, shift it back inside (--hx-shift).
  useLayoutEffect(() => {
    if (!dropdown) return;
    const fit = () => {
      const wrap = document.querySelector<HTMLElement>(".hx-dd[data-open=true] .hx-mega-wrap");
      if (!wrap) return;
      wrap.style.setProperty("--hx-shift", "0px");
      const r = wrap.getBoundingClientRect();
      const m = 12;
      const shift = r.left < m ? m - r.left : r.right > window.innerWidth - m ? window.innerWidth - m - r.right : 0;
      wrap.style.setProperty("--hx-shift", shift + "px");
    };
    fit();
    const t = window.setTimeout(fit, 30);
    window.addEventListener("resize", fit);
    return () => { window.clearTimeout(t); window.removeEventListener("resize", fit); };
  }, [dropdown]);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [accOpen, setAccOpen] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openDd = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdown(label);
  };
  const closeDd = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDropdown(null), 180);
  };
  // Header bar groups come from the server-built menu (same groups as the footer and search).
  const DESKTOP_GROUPS = useMemo(() => [PRODUCT, ...(siteMenu.sections ?? siteMenu.groups)], [siteMenu]);
  const searchIndex = useMemo(() => buildSearchIndex(siteMenu), [siteMenu]);

  // "/" opens search, like the reference header.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/input|textarea|select/i.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const nav = (href: string) => {
    setDropdown(null);
    setMenu(false);
    go(href);
  };
  // Header content from Master Dashboard (Site content → Header), else the built-in header below.
  const h = useSiteContent().header ?? {};
  const mdSocials = useMdSocials();
  const contact = useSiteContent().contact;
  const openLink = (l: MdLink) => {
    if (!l.url) return;
    if (l.url.startsWith("/")) nav(l.url);
    else if (l.new_tab) window.open(l.url, "_blank", "noopener,noreferrer");
    else window.location.assign(l.url);
  };
  // A button with no url keeps the product's own action: the filled one signs up, the others sign in.
  const runButton = (b: MdLink) => (b.url ? openLink(b) : b.primary ? onCta() : onLogin());
  const mdNav = h.nav?.length ? h.nav : null;
  // Every page belongs to exactly one directory section, which is also exactly one header group.
  const activeGroup = pathname ? (siteMenu.sectionPages ?? siteMenu.directory).find((d) => d.pages.some((p) => p.href === pathname || `/${d.label.toLowerCase()}${p.href}` === pathname))?.label : undefined;
  const ABOUT_HREF = "/about";
  const aboutActive = !!pathname && /(^|\/)about(\/|$)/.test(pathname);
  const pricingActive = pathname ? pathname === PRICING_HREF || pathname.startsWith("/pricing/") : active === "pricing";
  // The Contact page lives at /company/contact, so it must light up Contact, not the Company menu it sits under.
  const contactActive = pathname === "/contact" || pathname === "/company/contact" || pathname === "/product/contact";
  const groupActive = (g: Group) => !pricingActive && !contactActive && !aboutActive && (pathname ? g.label === activeGroup : g.children.some((c) => c.href === `/#${active}` || c.href === `/product/${active}`));

  return (
    <header className="hx" data-scrolled={scrolled}>
      <motion.div className="hx-progress" style={{ scaleX: progress }} aria-hidden="true" />
      {h.topbar?.text && (
        <div className="hx-topbar" style={{ textAlign: "center", fontSize: 13, padding: "6px 16px", background: "var(--primary)", color: "var(--on-primary)" }}>
          {h.topbar.text}
          {h.topbar.link?.url && (
            <button type="button" onClick={() => openLink(h.topbar!.link!)} style={{ marginLeft: 10, fontWeight: 700, textDecoration: "underline", background: "none", border: 0, color: "inherit", cursor: "pointer" }}>{h.topbar.link.label}</button>
          )}
        </div>
      )}
      <div className="hx-inner">
        <button type="button" className="hx-brand" onClick={onHome} aria-label="Lead27 home">
          <span className="hx-logo">L</span>
          <span className="hx-brand-name">Lead27</span>
        </button>

        <nav className="hx-menu" aria-label="Main">
          {mdNav ? (
            mdNav.map((item) => {
              if (!item.children?.length)
                return <button key={item.label} type="button" className="hx-link" data-active={!!item.url && pathname === item.url} onClick={() => openLink(item)}>{item.label}</button>;
              const open = dropdown === item.label;
              return (
                <div key={item.label} className="hx-dd" data-open={dropdown === item.label} data-single="true" onMouseEnter={() => openDd(item.label)} onMouseLeave={closeDd}>
                  <button type="button" className="hx-link" aria-expanded={open} aria-haspopup="true" onClick={() => setDropdown(open ? null : item.label)}>
                    {item.label}
                    <Chevron open={open} />
                  </button>
                  <AnimatePresence>
                    {open && (
                      <div className="hx-mega-wrap">
                        <motion.div className="hx-mega" style={{ "--cols": 1 } as React.CSSProperties} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18, ease: EASE }}>
                          <div className="hx-mega-col">
                            <div className="hx-mega-links">
                              {item.children.map((l) => <button key={l.label} type="button" onClick={() => openLink(l)}>{l.label}</button>)}
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (<>
          <button type="button" className="hx-link" data-active={!pathname && active === "home"} onClick={onHome}>
            Home
          </button>
          <div className="hx-dd" data-open={dropdown === "About"} data-single="false" onMouseEnter={() => openDd("About")} onMouseLeave={closeDd}>
            <button type="button" className="hx-link" data-active={aboutActive} aria-expanded={dropdown === "About"} aria-haspopup="true" onClick={() => setDropdown(dropdown === "About" ? null : "About")}>
              About
              <Chevron open={dropdown === "About"} />
            </button>
            <AnimatePresence>
              {dropdown === "About" && (
                <div className="hx-mega-wrap">
                  <motion.div className="hx-mega hx-about" style={{ "--cols": ABOUT_MENU.length } as React.CSSProperties} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18, ease: EASE }}>
                    {ABOUT_MENU.map((col) => (
                      <div key={col.title} className="hx-mega-col">
                        <p className="hx-mega-cap">{col.title}</p>
                        <div className="hx-mega-links hx-desc">
                          {col.links.map((l) => (
                            <button key={l.href} type="button" onClick={() => nav(l.href)}><b>{l.label}</b><small>{l.note}</small></button>
                          ))}
                        </div>
                        <button type="button" className="hx-mega-all hx-mega-foot" onClick={() => nav(col.foot.href)}>{col.foot.label} <Arrow /></button>
                      </div>
                    ))}
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
          {DESKTOP_GROUPS.map((g) => {
            const open = dropdown === g.label;
            return (
              <div key={g.label} className="hx-dd" data-open={dropdown === g.label} data-single={megaColumns(g).length === 1} onMouseEnter={() => openDd(g.label)} onMouseLeave={closeDd}>
                <button type="button" className="hx-link" data-active={groupActive(g)} aria-expanded={open} aria-haspopup="true" onClick={() => setDropdown(open ? null : g.label)}>
                  {g.label}
                  <Chevron open={open} />
                </button>
                <AnimatePresence>
                  {open && (
                    <div className="hx-mega-wrap">
                      <motion.div className="hx-mega" style={{ "--cols": Math.min(megaColumns(g).length, 5) } as React.CSSProperties} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18, ease: EASE }}>
                        {megaColumns(g).map((col) => (
                          <div key={col.title} className="hx-mega-col">
                            <button type="button" className="hx-mega-head" onClick={() => col.href && nav(col.href)}>
                              <span className="hx-mega-icon"><SectionIcon name={col.title} /></span>
                              <span>{col.title}</span>
                            </button>
                            <div className="hx-mega-links">
                              {col.links.map((l) => (
                                <button key={l.href} type="button" onClick={() => nav(l.href)}>{l.label}</button>
                              ))}
                            </div>
                            {col.more ? (
                              <button type="button" className="hx-mega-all" onClick={() => nav(col.href!)}>View All {col.more} Pages →</button>
                            ) : null}
                          </div>
                        ))}
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <button type="button" className="hx-link" data-active={pricingActive} aria-current={pricingActive ? "page" : undefined} onClick={() => nav(PRICING_HREF)}>
            Pricing
          </button>
          <button type="button" className="hx-link" data-active={contactActive} aria-current={contactActive ? "page" : undefined} onClick={() => nav("/contact")}>
            Contact
          </button>
          </>)}
        </nav>

        <div className="hx-actions">
          <button type="button" className="hx-outline hx-demo" onClick={openBookDemo}>Book a Demo</button>
          <button type="button" className="hx-search" onClick={() => setSearch(true)} aria-label="Search pages (press /)" title="Search (press /)" aria-haspopup="dialog" aria-expanded={search}>
            <SearchIcon />
          </button>
          <button type="button" className="hx-icon" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          {h.show_socials && mdSocials.map((s) => (s.url ? (
            <a key={s.network} className="hx-icon hx-hide-md" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.icon} /></svg></a>
          ) : (
            <span key={s.network} className="hx-icon hx-hide-md" role="img" aria-label={s.label}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.icon} /></svg></span>
          )))}
          {h.show_contact && contact?.support_email && (
            <a className="hx-plain hx-hide-md" href={`mailto:${contact.support_email}`}>{contact.support_email}</a>
          )}
          {h.show_contact && contact?.phone?.number && (
            <a className="hx-plain hx-hide-md" href={`tel:${(contact.phone.code ?? "") + contact.phone.number.replace(/\s+/g, "")}`}>{[contact.phone.code, contact.phone.number].filter(Boolean).join(" ")}</a>
          )}
          {h.buttons ? (
            h.buttons.map((b) =>
              b.primary ? (
                <button key={b.label} type="button" className="hx-cta" onClick={() => runButton(b)}>
                  <span>{b.label}</span>
                  <span className="hx-cta-arrow"><Arrow /></span>
                </button>
              ) : (
                <button key={b.label} type="button" className={b.plain ? "hx-plain hx-hide-md" : "hx-outline hx-hide-sm"} onClick={() => runButton(b)}>{b.label}</button>
              ),
            )
          ) : (<>
          <button type="button" className="hx-link hx-hide-sm" onClick={onLogin}>
            Sign In
          </button>
          <button type="button" className="hx-cta" onClick={onCta}>
            <span>Get Started</span>
            <span className="hx-cta-arrow">
              <Arrow />
            </span>
          </button>
          </>)}
          <button type="button" className="hx-icon hx-burger" onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close Menu" : "Open Menu"} aria-expanded={menu} aria-controls="hx-mobile-menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menu ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <MobileDrawer open={menu} onClose={() => setMenu(false)} id="hx-mobile-menu" label="Menu" className="hx-drawer">
            <div className="hx-drawer-head">
              <strong>Menu</strong>
              <button type="button" className="hx-drawer-close" onClick={() => setMenu(false)} aria-label="Close Menu">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="hx-mobile-inner">
              {mdNav ? (
                mdNav.map((item) =>
                  item.children?.length ? (
                    <div key={item.label} className="hx-acc">
                      <button type="button" className="hx-acc-row" aria-expanded={accOpen === item.label} onClick={() => setAccOpen(accOpen === item.label ? null : item.label)}>
                        {item.label}
                        <Chevron open={accOpen === item.label} />
                      </button>
                      {accOpen === item.label && (
                        <div className="hx-acc-panel">
                          {item.children.map((l) => <button key={l.label} type="button" className="hx-mobile-link" onClick={() => openLink(l)}>{l.label}</button>)}
                        </div>
                      )}
                    </div>
                  ) : (
                    <button key={item.label} type="button" className="hx-acc-row" onClick={() => openLink(item)}>{item.label}</button>
                  ),
                )
              ) : (<>
              <button type="button" className="hx-acc-row" data-active={!pathname && active === "home"} onClick={() => { setMenu(false); onHome(); }}>
                Home
              </button>
              <div className="hx-acc">
                <button type="button" className="hx-acc-row" data-active={aboutActive} aria-expanded={accOpen === "About"} onClick={() => setAccOpen(accOpen === "About" ? null : "About")}>
                  About
                  <Chevron open={accOpen === "About"} />
                </button>
                {accOpen === "About" && (
                  <div className="hx-acc-panel">
                    <button type="button" className="hx-mobile-link" onClick={() => nav(ABOUT_HREF)}>About Lead27</button>
                    {ABOUT_MENU.flatMap((c) => c.links).map((l) => <button key={l.href} type="button" className="hx-mobile-link" onClick={() => nav(l.href)}>{l.label}</button>)}
                  </div>
                )}
              </div>
              {DESKTOP_GROUPS.map((g) => {
                const isOpen = accOpen === g.label;
                return (
                  <div key={g.label} className="hx-acc">
                    <button type="button" className="hx-acc-row" data-active={groupActive(g)} aria-expanded={isOpen} onClick={() => setAccOpen(isOpen ? null : g.label)}>
                      {g.label}
                      <Chevron open={isOpen} />
                    </button>
                    {isOpen && (
                      <div className="hx-acc-panel">
                        {g.children.map((c) => (
                          <button key={c.href} type="button" className="hx-mobile-link" onClick={() => nav(c.href)}>{c.label}</button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <button type="button" className="hx-acc-row" data-active={pricingActive} onClick={() => nav(PRICING_HREF)}>
                Pricing
              </button>
              <button type="button" className="hx-acc-row" data-active={contactActive} aria-current={contactActive ? "page" : undefined} onClick={() => nav("/contact")}>
                Contact
              </button>
              </>)}
            </div>
            <div className="hx-acc-foot">
              {h.buttons ? (
                h.buttons.map((b) => (
                  <button key={b.label} type="button" className={b.primary ? "hx-acc-cta" : "hx-acc-signin"} onClick={() => { setMenu(false); runButton(b); }}>{b.label}</button>
                ))
              ) : (<>
              <button type="button" className="hx-acc-cta" onClick={() => { setMenu(false); onCta(); }}>Get Started</button>
              <button type="button" className="hx-acc-signin" onClick={() => { setMenu(false); onLogin(); }}>Sign In</button>
              </>)}
            </div>
      </MobileDrawer>

      <SearchPalette open={search} onClose={() => setSearch(false)} go={nav} index={searchIndex} />
    </header>
  );
}
