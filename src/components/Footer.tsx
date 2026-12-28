import React from 'react';
import { appleImg } from '../utils';
import { footerLinks } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="relative pt-16 pb-8 sm:px-10 px-5 bg-gradient-to-b from-ink to-burgundy-950">
      <div className="hairline absolute top-0 inset-x-0" />
      <div className="screen-max-width">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
          <div>
            <p className="text-3xl md:text-5xl font-bold tracking-tightest text-gradient">
              iPhone 18 Pro Max
            </p>
            <p className="mt-2 text-gray-200">Deep Burgundy. Deeper power.</p>
          </div>
          <a href="#closer-look" className="btn self-start md:self-auto">
            Buy now
          </a>
        </div>

        <p className="font-medium text-gray-100 text-xs">
          More ways to shop:{' '}
          <span className="underline text-rose-gold hover:text-white cursor-pointer">
            Find an Apple Store
          </span>{' '}
          or{' '}
          <span className="underline text-rose-gold hover:text-white cursor-pointer">
            other retailer
          </span>{' '}
          near you. Or call 000800-040-1966.
        </p>

        <div className="bg-white/10 my-5 h-px w-full" />

        <div className="flex md:flex-row flex-col md:items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-medium text-gray-100 text-xs">
            <img src={appleImg} alt="Apple" width={10} height={12} className="opacity-70" />
            Copyright © 2026 Apple Inc. All rights reserved. Concept design.
          </p>
          <div className="flex flex-wrap">
            {footerLinks.map((link, i) => (
              <p
                key={link}
                className="font-medium text-gray-100 text-xs hover:text-white cursor-pointer transition-colors"
              >
                {link}
                {i !== footerLinks.length - 1 && (
                  <span className="mx-2 text-white/25">|</span>
                )}
              </p>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
