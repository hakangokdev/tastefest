'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActiveLink = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  const Logo = () => (
    <svg className="h-8 w-8 text-[var(--primary-color)] transition-transform duration-300 hover:scale-110" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
    </svg>
  );

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/events', label: 'Events' },
    { href: '/chefs', label: 'Chefs' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
    { href: '/faq', label: 'FAQ' },
    { href: '/social', label: 'Social' }
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between whitespace-nowrap px-4 md:px-10 py-4 backdrop-blur-md transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/80 shadow-lg shadow-black/20' 
          : 'bg-black/30'
      }`}>
        <Link href="/" className="flex items-center gap-3 text-white group">
          <Logo />
          <h2 className="font-serif text-xl md:text-2xl font-bold tracking-wider group-hover:text-[var(--primary-color)] transition-colors duration-300">
            TasteFest
          </h2>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
                isActiveLink(link.href) 
                  ? 'text-[var(--primary-color)] border-b-2 border-[var(--primary-color)] pb-1' 
                  : 'text-[var(--text-light)] hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side buttons */}
        <div className="flex items-center gap-3">
          {/* Auth buttons for desktop */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/auth" className="flex items-center justify-center rounded-full h-9 px-4 text-white/80 hover:text-white text-sm font-medium transition-colors duration-300 hover:bg-white/10">
              <span className="material-symbols-outlined text-lg mr-1">person</span>
              Login
            </Link>
          </div>

          {/* Buy Tickets Button */}
          <Link href="/tickets" className="cta-button hidden sm:flex min-w-[100px] items-center justify-center rounded-full h-10 px-5 bg-[var(--primary-color)] text-[var(--dark-bg)] text-sm font-bold tracking-wider">
            <span>Buy Tickets</span>
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
        isMenuOpen 
          ? 'opacity-100 pointer-events-auto' 
          : 'opacity-0 pointer-events-none'
      }`}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        
        {/* Mobile Menu Panel */}
        <div className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-[var(--dark-bg)] border-l border-[var(--border-color)] transform transition-transform duration-300 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-full pt-20 px-6">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.href}
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg font-medium transition-all duration-300 py-3 px-4 rounded-lg hover:bg-white/5 ${
                    isActiveLink(link.href) 
                      ? 'text-[var(--primary-color)] bg-[var(--primary-color)]/10' 
                      : 'text-white hover:text-[var(--primary-color)]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-8 pt-8 border-t border-[var(--border-color)] space-y-4">
              <Link 
                href="/auth" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full h-12 px-4 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors duration-300"
              >
                <span className="material-symbols-outlined">person</span>
                Login / Register
              </Link>
              
              <Link 
                href="/tickets" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center w-full h-12 px-4 bg-[var(--primary-color)] text-[var(--dark-bg)] rounded-lg font-bold transition-all duration-300 hover:scale-105"
              >
                Buy Tickets
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
