import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';

// ============================================
// DATA
// ============================================

const PRODUCTS = [
  {
    id: 'breakfast-packs',
    name: 'Breakfast Packs',
    description: 'A hearty morning spread with eggs, sausages, and freshly baked bread.',
    price: '₦3,500',
    image: 'https://images.unsplash.com/photo-1533089862017-5614ec87e9af?w=600&h=450&fit=crop',
  },
  {
    id: 'banana-bread',
    name: 'Banana Bread',
    description: 'Moist, fragrant, and perfectly sweet. A timeless classic, elevated.',
    price: '₦2,800',
    image: 'https://images.unsplash.com/photo-1603199848711-55116c681886?w=600&h=450&fit=crop',
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    description: 'Crispy golden fries topped with savory sauces, cheese, and fresh herbs.',
    price: '₦3,200',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600&h=450&fit=crop',
  },
  {
    id: 'shawarma',
    name: 'Shawarma',
    description: 'Tender, spiced meat wrapped in warm flatbread with fresh vegetables.',
    price: '₦2,500',
    image: 'https://images.unsplash.com/photo-1644365584070-723944f7841f?w=600&h=450&fit=crop',
  },
  {
    id: 'suya-pies',
    name: 'Suya Pies',
    description: 'Flaky pastry filled with spicy suya meat — a Nigerian twist on a classic.',
    price: '₦2,200',
    image: 'https://images.unsplash.com/photo-1621993202320-6b9eaf443dc2?w=600&h=450&fit=crop',
  },
  {
    id: 'mini-burgers',
    name: 'Mini Burgers',
    description: 'Juicy, flavorful sliders perfect for sharing — or keeping all to yourself.',
    price: '₦3,000',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=450&fit=crop',
  },
];

const INSTAGRAM_IMAGES = [
  'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=400&fit=crop',
];

const WHATSAPP_NUMBER = '2348012345678';

// ============================================
// HOOKS
// ============================================

function useScrollReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function useWishlist() {
  const [wishlist, setWishlist] = useState(() => {
    if (typeof window === 'undefined') return {};
    try {
      return JSON.parse(window.localStorage.getItem('pibakes_wishlist')) || {};
    } catch {
      return {};
    }
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    window.localStorage.setItem('pibakes_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const next = { ...prev };
      if (next[product.id]) {
        delete next[product.id];
        setToast({ message: 'Removed from wishlist', key: Date.now() });
      } else {
        next[product.id] = product;
        setToast({ message: 'Added to wishlist', key: Date.now() });
      }
      return next;
    });
  }, []);

  const isInWishlist = useCallback((id) => !!wishlist[id], [wishlist]);
  const wishlistCount = Object.keys(wishlist).length;
  const wishlistItems = Object.values(wishlist);

  const orderWishlist = useCallback(() => {
    if (wishlistItems.length === 0) {
      setToast({ message: 'Your wishlist is empty', key: Date.now() });
      return;
    }
    let message = "Hi PI Bakes! I'd like to order from my wishlist:\n\n";
    wishlistItems.forEach((item, i) => {
      message += `${i + 1}. ${item.name} - ${item.price}\n`;
    });
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  }, [wishlistItems]);

  return { wishlist, toggleWishlist, isInWishlist, wishlistCount, wishlistItems, toast, setToast, orderWishlist };
}

// ============================================
// COMPONENTS
// ============================================

function WhatsAppIcon({ className = '' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.134 1.585 5.937L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function HeartIcon({ filled, className = '' }) {
  return (
    <svg className={className} fill={filled ? '#8BB8E8' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
    </svg>
  );
}

function InstagramIcon({ className = '' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function Toast({ message, onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 2500);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#2C2420] text-[#F5EDE0] px-8 py-4 text-sm z-50 animate-[fadeUp_0.5s_ease]">
      {message}
    </div>
  );
}

/* Legacy navbar moved to src/components/Navbar.jsx.
function LegacyNavbar({ wishlistCount, onWishlistClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.pageYOffset > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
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
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <a href="#home">
              <Logo />
            </a>

            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative text-sm font-medium tracking-wide uppercase text-[#2C2420] group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#8BB8E8] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                </a>
              ))}
              <button
                onClick={onWishlistClick}
                className="relative text-sm font-medium tracking-wide uppercase text-[#2C2420] group"
              >
                Wishlist
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-5 w-[18px] h-[18px] bg-[#8BB8E8] text-[#2C2420] text-[10px] font-semibold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 text-sm font-medium tracking-wide rounded-sm transition-all duration-400 hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(37,211,102,0.3)]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Order Now
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      Mobile Menu
      <div className={`fixed inset-0 bg-[#F5EDE0] z-40 lg:hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        menuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-3xl text-[#2C2420]"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onWishlistClick(); }}
            className="font-serif text-3xl text-[#2C2420] flex items-center gap-3"
          >
            Wishlist
            {wishlistCount > 0 && (
              <span className="w-[18px] h-[18px] bg-[#8BB8E8] text-[#2C2420] text-[10px] font-semibold rounded-full flex items-center justify-center static">
                {wishlistCount}
              </span>
            )}
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-8 inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 text-lg font-medium rounded-sm"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
*/

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0">
      {/* Decorative circles */}
      <div className="absolute w-[600px] h-[600px] -top-40 -right-40 rounded-full bg-[rgba(139,184,232,0.08)] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] -bottom-20 -left-20 rounded-full bg-[rgba(139,184,232,0.06)] pointer-events-none" />
      <div className="absolute w-full h-px top-1/3 left-0 bg-gradient-to-r from-transparent via-[rgba(44,36,32,0.15)] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative z-10 order-2 lg:order-1">
            <h1 className="font-serif font-medium text-[#2C2420] leading-[0.95] tracking-[-0.03em] text-[clamp(2.8rem,8vw,7rem)] animate-[mottoReveal_1.2s_ease_forwards]">
              Baked with love.<br />
              <span className="italic text-[#6B9FD4]">Made For you.</span>
            </h1>
            <p className="text-[#2C2420]/70 text-base lg:text-lg leading-relaxed max-w-md mb-10 mt-8 font-light animate-[fadeUp_0.9s_0.3s_ease_forwards] opacity-0">
              Handcrafted Nigerian comfort food, made fresh every day. From our kitchen to your heart — because you deserve something special.
            </p>
            <div className="flex flex-wrap gap-4 animate-[fadeUp_0.9s_0.5s_ease_forwards] opacity-0">
              <a
                href="#menu"
                className="inline-flex items-center bg-[#8BB8E8] text-[#2C2420] px-8 py-4 text-sm font-medium tracking-wide rounded-sm transition-all duration-400 hover:bg-[#6B9FD4] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(139,184,232,0.35)]"
              >
                Explore Menu
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 text-sm font-medium tracking-wide rounded-sm transition-all duration-400 hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(37,211,102,0.3)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 animate-[scaleIn_0.8s_0.2s_ease_forwards] opacity-0">
            <div className="relative aspect-[4/5] lg:aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=700&h=900&fit=crop"
                alt="Freshly baked banana bread"
                className="w-full h-full object-cover"
                style={{ clipPath: 'polygon(0 0, 100% 3%, 95% 100%, 5% 97%)' }}
              />
              <div className="absolute -bottom-6 -left-6 lg:-bottom-10 lg:-left-10 bg-[#8BB8E8] p-6 lg:p-10 animate-[fadeUp_0.9s_0.7s_ease_forwards] opacity-0">
                <span className="block text-3xl lg:text-5xl font-serif font-bold text-[#2C2420]">6</span>
                <span className="text-xs uppercase tracking-wider text-[#2C2420]/70">Signature<br/>Products</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
        <svg className="w-5 h-5 text-[#2C2420]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </div>
    </section>
  );
}

function Introduction() {
  const [ref, visible] = useScrollReveal();

  return (
    <section className="py-24 lg:py-40 relative overflow-hidden">
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[clamp(8rem,20vw,16rem)] text-[rgba(139,184,232,0.06)] font-serif font-light tracking-[-0.05em] whitespace-nowrap pointer-events-none select-none">
        PI
      </div>
      <div ref={ref} className={`max-w-4xl mx-auto px-6 lg:px-10 text-center transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[50px]'
      }`}>
        <span className="text-xs uppercase tracking-[0.3em] text-[#6B9FD4] mb-6 block">Welcome</span>
        <p className="font-serif text-2xl lg:text-4xl xl:text-5xl leading-snug text-[#2C2420] font-light">
          We are a small, passionate team in Lagos, crafting <span className="italic text-[#6B9FD4]">unforgettable flavors</span> that bring people together. Every bite tells a story of care, quality, and the vibrant spirit of Nigeria.
        </p>
      </div>
    </section>
  );
}

function ProductCard({ product, isWishlisted, onToggleWishlist, delay }) {
  const [ref, visible] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`group transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[50px]'
      }`}
      style={{ transitionDelay: `${delay * 0.1}s` }}
    >
      <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2">
        <div className="relative overflow-hidden mb-5 aspect-[4/3] bg-[#EDE4D4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          <button
            onClick={() => onToggleWishlist(product)}
            aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm transition-all duration-300 hover:scale-110"
          >
            <HeartIcon
              filled={isWishlisted}
              className={`w-5 h-5 ${isWishlisted ? 'text-[#8BB8E8]' : 'text-[#2C2420]'}`}
            />
          </button>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl lg:text-2xl font-medium mb-1 text-[#2C2420]">{product.name}</h3>
            <p className="text-[#2C2420]/50 text-sm leading-relaxed">{product.description}</p>
          </div>
          <span className="font-medium text-[#6B9FD4] whitespace-nowrap font-[tabular-nums]">{product.price}</span>
        </div>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi PI Bakes! I'd like to order ${product.name}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex text-xs font-semibold uppercase tracking-[0.16em] text-[#2C2420] border-b border-[#8BB8E8] pb-1 transition-colors hover:text-[#6B9FD4]"
        >
          Order this item
        </a>
      </div>
    </div>
  );
}

function MenuSection({ toggleWishlist, isInWishlist }) {
  const [headerRef, headerVisible] = useScrollReveal();
  const [ctaRef, ctaVisible] = useScrollReveal();

  return (
    <section id="menu" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 lg:mb-24 gap-6">
          <div ref={headerRef} className={`transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            headerVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[60px]'
          }`}>
            <span className="text-xs uppercase tracking-[0.3em] text-[#6B9FD4] mb-4 block">The Menu</span>
            <h2 className="font-serif font-medium text-[#2C2420] leading-none tracking-[-0.02em] text-[clamp(2rem,5vw,4rem)]">
              What we're<br/><span className="italic">serving</span>
            </h2>
          </div>
          <p className="text-[#2C2420]/60 max-w-sm text-sm leading-relaxed transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] opacity-0 translate-x-[60px] animate-[slideInRight_0.9s_ease_forwards]">
            Each item is made to order with fresh, locally-sourced ingredients. No shortcuts, no compromises — just honest, delicious food.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {PRODUCTS.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={isInWishlist(product.id)}
              onToggleWishlist={toggleWishlist}
              delay={i}
            />
          ))}
        </div>

        <div ref={ctaRef} className={`mt-16 lg:mt-24 text-center transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[50px]'
        }`}>
          <p className="text-[#2C2420]/50 text-sm mb-4">Ready to place your order?</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-4 text-base font-medium rounded-sm transition-all duration-400 hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(37,211,102,0.3)]"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function FeaturedProduct({ toggleWishlist, isInWishlist }) {
  const [leftRef, leftVisible] = useScrollReveal();
  const [rightRef, rightVisible] = useScrollReveal();

  const bananaBread = PRODUCTS.find(p => p.id === 'banana-bread');

  return (
    <section className="py-24 lg:py-40 bg-[#EDE4D4]/30 relative overflow-hidden">
      <div className="absolute top-[-50%] right-[-20%] w-[80%] h-[200%] bg-[rgba(139,184,232,0.06)] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div ref={leftRef} className={`relative order-2 lg:order-1 transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[60px]'
          }`}>
            <div className="aspect-[3/4] overflow-hidden" style={{ clipPath: 'polygon(0 8%, 100% 0, 100% 92%, 0 100%)' }}>
              <img
                src="https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=700&h=900&fit=crop"
                alt="Banana Bread - Our Signature"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 lg:top-8 lg:-right-8 bg-[#2C2420] text-[#F5EDE0] px-6 py-3">
              <span className="text-xs uppercase tracking-[0.2em]">Signature</span>
            </div>
          </div>
          <div ref={rightRef} className={`order-1 lg:order-2 transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[60px]'
          }`}>
            <span className="text-xs uppercase tracking-[0.3em] text-[#6B9FD4] mb-6 block">Featured</span>
            <h2 className="font-serif font-medium text-[#2C2420] leading-none tracking-[-0.02em] text-[clamp(2rem,5vw,4rem)] mb-6">
              Banana<br/><span className="italic">Bread</span>
            </h2>
            <p className="text-[#2C2420]/60 leading-relaxed mb-8 max-w-md">
              Our most loved creation. Made with perfectly ripe bananas, a hint of vanilla, and a secret blend of spices that makes every slice unforgettable. It's comfort, warmth, and home — all in one bite.
            </p>
            <div className="flex items-center gap-6 mb-10">
              <span className="font-serif text-3xl text-[#2C2420] font-[tabular-nums]">₦2,800</span>
              <span className="text-[#2C2420]/40 text-sm">per loaf</span>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi PI Bakes! I'd like to order Banana Bread")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#8BB8E8] text-[#2C2420] px-8 py-4 text-sm font-medium tracking-wide rounded-sm transition-all duration-400 hover:bg-[#6B9FD4] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(139,184,232,0.35)]"
              >
                Order This Item
              </a>
              <button
                onClick={() => toggleWishlist(bananaBread)}
                className="inline-flex items-center gap-2 border-[1.5px] border-[#2C2420] text-[#2C2420] px-8 py-4 text-sm font-medium tracking-wide rounded-sm transition-all duration-400 hover:bg-[#2C2420] hover:text-[#F5EDE0] hover:-translate-y-0.5"
              >
                <HeartIcon filled={isInWishlist('banana-bread')} className="w-4 h-4" />
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  const [titleRef, titleVisible] = useScrollReveal();
  const cards = [
    { emoji: '🌿', title: 'Always Fresh', text: 'We bake in small batches every single day. Nothing sits overnight. Nothing is mass-produced. Freshness is our non-negotiable promise.' },
    { emoji: '✨', title: 'Quality First', text: 'From farm-fresh eggs to premium flour and authentic Nigerian spices, we source only the best. Quality you can taste in every bite.' },
    { emoji: '💙', title: 'Made With Care', text: 'Every product is handcrafted with attention and love. We\'re not just making food — we\'re creating moments of joy for you and your loved ones.' },
  ];

  return (
    <section className="py-24 lg:py-40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={titleRef} className={`text-center mb-16 lg:mb-24 transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[50px]'
        }`}>
          <span className="text-xs uppercase tracking-[0.3em] text-[#6B9FD4] mb-4 block">Why Us</span>
          <h2 className="font-serif font-medium text-[#2C2420] leading-none tracking-[-0.02em] text-[clamp(2rem,5vw,4rem)]">
            The PI Bakes<br/><span className="italic">Difference</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {cards.map((card, i) => (
            <WhyCard key={i} card={card} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyCard({ card, delay }) {
  const [ref, visible] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`relative p-10 bg-white/40 border border-[rgba(44,36,32,0.08)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white/70 hover:border-[rgba(139,184,232,0.3)] hover:-translate-y-1 group ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[50px]'
      }`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="absolute top-0 left-0 w-[3px] h-0 bg-[#8BB8E8] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:h-full" />
      <span className="block text-4xl mb-6">{card.emoji}</span>
      <h3 className="font-serif text-xl font-medium mb-3 text-[#2C2420]">{card.title}</h3>
      <p className="text-[#2C2420]/50 text-sm leading-relaxed">{card.text}</p>
    </div>
  );
}

function StorySection() {
  const [leftRef, leftVisible] = useScrollReveal();
  const [rightRef, rightVisible] = useScrollReveal();

  return (
    <section id="story" className="py-24 lg:py-40 bg-[#EDE4D4]/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div ref={leftRef} className={`transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[60px]'
          }`}>
            <span className="text-xs uppercase tracking-[0.3em] text-[#6B9FD4] mb-4 block">Our Story</span>
            <h2 className="font-serif font-medium text-[#2C2420] leading-none tracking-[-0.02em] text-[clamp(2rem,5vw,4rem)] mb-8">
              Small team.<br />Big <span className="italic">dreams.</span>
            </h2>
            <div className="space-y-6 text-[#2C2420]/60 leading-relaxed">
              <p>
                PI Bakes started in a tiny Lagos kitchen with one simple belief: that great food brings people together. What began as weekend baking for friends quickly grew into something bigger — a brand built on passion, persistence, and the pursuit of flavor.
              </p>
              <p>
                We're still small, still growing, and still handcrafting every single item that leaves our kitchen. No factory lines, no corporate playbook — just a dedicated team that wakes up early to make sure your food is perfect.
              </p>
              <p className="text-[#2C2420] font-medium">
                This is just the beginning. Thank you for being part of our story.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="w-16 h-px bg-[#8BB8E8]" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#2C2420]/40">Est. 2024</span>
            </div>
          </div>
          <div ref={rightRef} className={`relative transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[60px]'
          }`}>
            <div className="aspect-[4/5] overflow-hidden" style={{ clipPath: 'polygon(0 8%, 100% 0, 100% 92%, 0 100%)' }}>
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&h=875&fit=crop"
                alt="Baking in the kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:bottom-12 lg:-right-10 bg-white p-6 lg:p-8 shadow-xl">
              <span className="block font-serif text-4xl lg:text-5xl font-bold text-[#2C2420]">500+</span>
              <span className="text-xs uppercase tracking-wider text-[#2C2420]/50">Happy<br/>Customers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InstagramSection() {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16 gap-6">
          <div ref={headerRef} className={`transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            headerVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[60px]'
          }`}>
            <span className="text-xs uppercase tracking-[0.3em] text-[#6B9FD4] mb-4 block">Follow Along</span>
            <h2 className="font-serif font-medium text-[#2C2420] leading-none tracking-[-0.02em] text-[clamp(2rem,5vw,4rem)]">
              @pibakes<br/><span className="italic">on Instagram</span>
            </h2>
          </div>
          <a
            href="https://instagram.com/pibakes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border-[1.5px] border-[#2C2420] text-[#2C2420] px-6 py-3 text-sm font-medium tracking-wide rounded-sm transition-all duration-400 hover:bg-[#2C2420] hover:text-[#F5EDE0] self-start"
          >
            Follow Us
          </a>
        </div>

        <div ref={gridRef} className={`grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          gridVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {INSTAGRAM_IMAGES.map((img, i) => (
            <InstaItem key={i} image={img} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InstaItem({ image, delay }) {
  return (
    <div
      className="relative aspect-square overflow-hidden cursor-pointer group"
      style={{ animationDelay: `${delay}s` }}
    >
      <img src={image} alt="Instagram post" className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
      <div className="absolute inset-0 bg-[rgba(44,36,32,0)] group-hover:bg-[rgba(44,36,32,0.2)] transition-all duration-400" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10">
        <InstagramIcon className="w-8 h-8 text-white" />
      </div>
    </div>
  );
}

function FinalCTA() {
  const [ref, visible] = useScrollReveal();

  return (
    <section className="py-24 lg:py-40 bg-[#2C2420] text-[#F5EDE0] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[rgba(139,184,232,0.05)] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center relative z-10">
        <div ref={ref} className={`transition-all duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[50px]'
        }`}>
          <span className="text-xs uppercase tracking-[0.3em] text-[#8BB8E8] mb-6 block">Ready to order?</span>
          <h2 className="font-serif text-4xl lg:text-6xl xl:text-7xl font-medium mb-8 leading-tight">
            Your next favorite<br/><span className="italic text-[#8BB8E8]">meal awaits.</span>
          </h2>
          <p className="text-[#F5EDE0]/50 max-w-lg mx-auto mb-10 leading-relaxed">
            Whether it's a quick treat or a full spread for friends, we're here to make it happen. Message us on WhatsApp and let's get baking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-5 text-base font-medium rounded-sm transition-all duration-400 hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(37,211,102,0.3)] w-full sm:w-auto justify-center"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Order on WhatsApp
            </a>
            <a
              href="#menu"
              className="inline-flex items-center border border-[#F5EDE0]/20 text-[#F5EDE0] px-10 py-5 text-base font-medium rounded-sm hover:bg-[#F5EDE0]/10 transition-all w-full sm:w-auto justify-center"
            >
              View Menu
            </a>
          </div>
          <div className="mt-12 pt-12 border-t border-[#F5EDE0]/10">
            <p className="text-[#F5EDE0]/30 text-sm">
              WhatsApp: <span className="text-[#F5EDE0]/50">+234 801 234 5678</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-16 lg:py-20 bg-[#F5EDE0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="text-center lg:text-left">
            <a href="#home" aria-label="PI Bakes home" className="mb-4 flex justify-center lg:justify-start">
              <img
                src="/nav-logo.png"
                alt="PI Bakes, estd 2024"
                className="h-16 w-52 object-contain"
              />
            </a>
            <p className="font-serif text-lg italic text-[#2C2420]/60">
              Baked with love.<br/>Made For you.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
            <a href="#home" className="text-sm uppercase tracking-wide text-[#2C2420] hover:text-[#8BB8E8] transition-colors">Home</a>
            <a href="#menu" className="text-sm uppercase tracking-wide text-[#2C2420] hover:text-[#8BB8E8] transition-colors">Menu</a>
            <a href="#story" className="text-sm uppercase tracking-wide text-[#2C2420] hover:text-[#8BB8E8] transition-colors">Our Story</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-sm uppercase tracking-wide text-[#2C2420] hover:text-[#8BB8E8] transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://instagram.com/pibakes" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[#2C2420]/10 rounded-full flex items-center justify-center hover:bg-[#8BB8E8] hover:border-[#8BB8E8] hover:text-white transition-all text-[#2C2420]">
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[#2C2420]/10 rounded-full flex items-center justify-center hover:bg-[#8BB8E8] hover:border-[#8BB8E8] hover:text-white transition-all text-[#2C2420]">
              <WhatsAppIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#2C2420]/5 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-[#2C2420]/30 text-xs">© 2024 PI Bakes. All rights reserved.</p>
          <p className="text-[#2C2420]/30 text-xs">Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MAIN APP
// ============================================

export default function App() {
  const { toggleWishlist, isInWishlist, wishlistCount, toast, setToast, orderWishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-[#F5EDE0] text-[#2C2420] font-sans overflow-x-hidden">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes mottoReveal {
          from { opacity: 0; transform: translateY(30px) rotate(-2deg); }
          to { opacity: 1; transform: translateY(0) rotate(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        ::selection {
          background: rgba(139, 184, 232, 0.4);
          color: #2C2420;
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #F5EDE0; }
        ::-webkit-scrollbar-thumb { background: #8BB8E8; border-radius: 4px; }
      `}</style>

      <Navbar
        wishlistCount={wishlistCount}
        onWishlistClick={orderWishlist}
        WhatsAppIcon={WhatsAppIcon}
        whatsappNumber={WHATSAPP_NUMBER}
      />
      <Hero />
      <Introduction />
      <MenuSection toggleWishlist={toggleWishlist} isInWishlist={isInWishlist} />
      <FeaturedProduct toggleWishlist={toggleWishlist} isInWishlist={isInWishlist} />
      <WhySection />
      <StorySection />
      <InstagramSection />
      <FinalCTA />
      <Footer />

      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  );
}
