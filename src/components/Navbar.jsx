import { useEffect, useState } from 'react';

function WishlistIcon({ className = '' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

export default function Navbar({ wishlistCount, onWishlistClick, WhatsAppIcon, whatsappNumber }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.pageYOffset > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#menu', label: 'Menu' },
    { href: '#story', label: 'Our Story' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#F5EDE0]/95 backdrop-blur-md shadow-[0_1px_20px_rgba(44,36,32,0.05)]' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <a href="#home" aria-label="PI Bakes home" className="flex shrink-0 items-center">
              <img
                src="/nav-logo.png"
                alt="PI Bakes, estd 2024"
                className="h-12 w-32 object-contain object-left sm:h-14 sm:w-40 lg:h-16 lg:w-52"
              />
            </a>

            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="relative text-sm font-medium tracking-wide uppercase text-[#2C2420] group">
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#8BB8E8] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                </a>
              ))}
              <button onClick={onWishlistClick} aria-label={`Order wishlist${wishlistCount ? ` (${wishlistCount} items)` : ''}`} className="relative flex h-10 w-10 items-center justify-center text-[#2C2420] transition-colors hover:text-[#6B9FD4]">
                <WishlistIcon className="h-5 w-5" />
                {wishlistCount > 0 && <span className="absolute -top-1.5 -right-1 w-[18px] h-[18px] bg-[#8BB8E8] text-[#2C2420] text-[10px] font-semibold rounded-full flex items-center justify-center">{wishlistCount}</span>}
              </button>
            </div>

            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hidden lg:inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 text-sm font-medium tracking-wide rounded-sm transition-all duration-400 hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(37,211,102,0.3)]">
              <WhatsAppIcon className="w-4 h-4" />
              Order on WhatsApp
            </a>

            <button onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} className="shrink-0 lg:hidden p-2">
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 bg-[#F5EDE0] z-40 lg:hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="font-serif text-3xl text-[#2C2420]">{link.label}</a>
          ))}
          <button onClick={() => { setMenuOpen(false); onWishlistClick(); }} aria-label="Order wishlist" className="flex items-center gap-3 font-serif text-3xl text-[#2C2420]">
            <WishlistIcon className="h-7 w-7" />
            {wishlistCount > 0 && <span className="w-[18px] h-[18px] bg-[#8BB8E8] text-[#2C2420] text-[10px] font-semibold rounded-full flex items-center justify-center">{wishlistCount}</span>}
          </button>
          <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="mt-8 inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 text-lg font-medium rounded-sm">
            <WhatsAppIcon className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
