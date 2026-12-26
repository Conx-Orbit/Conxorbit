import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "../../../content/siteContent";
import { api } from "../../../api/client";
import brandLogo from "../../../assets/images/Logo.png";
import { scrollToTop } from "../../../utils/scrollToTop";
import styles from "./Navbar.module.css";

export default function Navbar({ standalone = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionChildren, setSolutionChildren] = useState([]);
  const toggleRef = useRef(null);
  const menuRefs = useRef({});
  const location = useLocation();

  useEffect(() => {
    let alive = true;

    api
      .getSolutions()
      .then((rows) => {
        if (!alive) return;
        const children = (rows || [])
          .map((row) => ({
            label: row.name,
            href: `/solutions/${row.slug}`,
          }))
          .filter((row) => row.label && row.href)
          .sort((a, b) => a.label.localeCompare(b.label));

        setSolutionChildren([
          ...children,
          { label: "View All Solutions", href: "/solutions", emphasis: true },
        ]);
      })
      .catch(() => {
        if (!alive) return;
        setSolutionChildren([{ label: "View All Solutions", href: "/solutions", emphasis: true }]);
      });

    return () => {
      alive = false;
    };
  }, []);

  const effectiveLinks = navLinks.map((link) =>
    link.label === "Solutions"
      ? {
          ...link,
          children: solutionChildren,
        }
      : link
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!openMenu) return undefined;

    const onDoc = (event) => {
      const current = menuRefs.current[openMenu];
      if (!current?.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [openMenu]);

  const isLinkActive = (link) => {
    if (link.label === "Solutions") return location.pathname.startsWith("/solutions");
    if (link.label === "Trades") return location.pathname.startsWith("/trades");
    if (link.label === "Services") return location.pathname.startsWith("/services");
    if (link.label === "Free Tools") return standalone;
    return false;
  };

  return (
    <header
      className={`${styles.header}${scrolled ? ` ${styles.scrolled}` : ""}${
        mobileOpen ? ` ${styles.mobileOpen}` : ""
      }`}
    >
      <Link reloadDocument={standalone} className={styles.brand} to="/" onClick={() => scrollToTop()}>
        <img className={styles.navLogo} src={brandLogo} alt="ConX Orbit logo" />
        <span className={styles.logo}>ConX Orbit</span>
      </Link>

      <button
        type="button"
        ref={toggleRef}
        className={styles.menuToggle}
        aria-expanded={mobileOpen}
        aria-label="Toggle navigation"
        onClick={() => {
          setOpenMenu(null);
          setMobileOpen((v) => !v);
        }}
      >
        <span />
        <span />
      </button>

      <nav
        className={styles.nav}
        aria-label="Primary navigation"
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (openMenu) {
            menuRefs.current[openMenu]?.querySelector("button")?.focus();
            setOpenMenu(null);
          } else if (mobileOpen) {
            setMobileOpen(false);
            toggleRef.current?.focus();
          }
        }}
      >
        {effectiveLinks.map((link) =>
          link.children ? (
            <div
              key={link.label}
              className={`${styles.dropdown}${
                openMenu === link.label ? ` ${styles.dropdownOpen}` : ""
              }`}
              ref={(el) => {
                menuRefs.current[link.label] = el;
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && !mobileOpen) setOpenMenu(link.label);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && !mobileOpen) setOpenMenu(null);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setOpenMenu((current) => current === link.label ? null : current);
                }
              }}
            >
              <button
                type="button"
                className={isLinkActive(link) ? styles.activeLink : styles.link}
                aria-expanded={openMenu === link.label}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  // A desktop mouse may already have opened this menu on hover.
                  const hovered = event.detail > 0 && !mobileOpen &&
                    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
                  setOpenMenu((prev) => (prev === link.label && !hovered ? null : link.label));
                }}
              >
                {link.label}
                <span className={styles.chevron} aria-hidden="true">
                  ▾
                </span>
              </button>
              <div
                className={`${styles.menu}${link.children.some(child => child.description) ? ` ${styles.described}` : ""}${
                  openMenu === link.label ? ` ${styles.menuOpen}` : ""
                }`}
              >
                {link.children.map((child) => (
                  <NavLink
                    key={child.href}
                    to={child.href}
                    reloadDocument={standalone || child.reloadDocument}
                    end={child.href === "/solutions"}
                    className={({ isActive }) => {
                      const base = child.emphasis
                        ? styles.menuViewAll
                        : isActive
                          ? styles.menuActive
                          : styles.menuLink;
                      return child.emphasis && isActive
                        ? `${styles.menuViewAll} ${styles.menuViewAllActive}`
                        : base;
                    }}
                    onClick={() => {
                      setOpenMenu(null);
                      setMobileOpen(false);
                      scrollToTop();
                    }}
                  >
                    {child.description ? (
                      <>
                        <strong>{child.label}</strong>
                        <span className={styles.description}>{child.description}</span>
                      </>
                    ) : child.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ) : (
            <NavLink
              key={link.href}
              to={link.href}
              reloadDocument={standalone}
              className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
              onClick={() => {
                setMobileOpen(false);
                scrollToTop();
              }}
            >
              {link.label}
            </NavLink>
          )
        )}
      </nav>

      <Link
        className={`${styles.button} btnMotion`}
        reloadDocument={standalone}
        to="/book-discovery"
        onClick={() => scrollToTop()}
      >
        Book a Discovery Call
      </Link>
    </header>
  );
}
