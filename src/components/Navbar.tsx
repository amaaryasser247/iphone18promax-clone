import React, { useEffect, useState } from 'react';
import { appleImg, bagImg, searchImg } from '../utils';
import { navLists } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/75 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="screen-max-width flex items-center h-12 px-5 sm:px-10 xl:px-0">
        <a href="#top" aria-label="Apple Home">
          <img src={appleImg} alt="Apple" width={14} height={18} />
        </a>

        <div className="flex flex-1 justify-center max-sm:hidden">
          {navLists.map((nav) => (
            <a
              key={nav}
              href={nav === 'iPhone' ? '#closer-look' : '#highlights'}
              className="px-4 lg:px-5 text-xs text-gray-200/85 hover:text-white transition-colors"
            >
              {nav}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6 max-sm:justify-end max-sm:flex-1">
          <button type="button" aria-label="Search" className="opacity-80 hover:opacity-100 transition">
            <img src={searchImg} alt="Search" width={16} height={16} />
          </button>
          <button type="button" aria-label="Shopping Bag" className="opacity-80 hover:opacity-100 transition">
            <img src={bagImg} alt="Bag" width={16} height={16} />
          </button>
          <a
            href="#buy"
            className={`hidden sm:inline-flex text-xs font-medium px-3.5 py-1.5 rounded-full bg-burgundy-500 hover:bg-burgundy-400 text-white transition-all duration-500 ${
              scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none'
            }`}
          >
            Buy
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
