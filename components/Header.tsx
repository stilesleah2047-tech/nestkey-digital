'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { brand, isCurrent, mainNav } from '../lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [path]);

  // Escape closes the mobile menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Subtle shadow once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent the page behind the open mobile menu from scrolling.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav">
        <Link className="header-brand" href="/" aria-label={`${brand.name} home`}>
          <Logo />
          <span className="brand-promise">{brand.promise}</span>
        </Link>

        <button
          className="menu-button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
          <span className={`menu-icon${open ? ' is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav
          id="main-navigation"
          className={`navigation${open ? ' open' : ''}`}
          aria-label="Main navigation"
        >
          {mainNav.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent(path, href) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
          <Link className="button small" href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
