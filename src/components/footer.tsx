import Link from "next/link";
import { FC } from "react";

const Footer: FC = () => {
  return (
    <footer className="w-full bg-variant-background text-white pt-12 mt-24">
      {/* Top section with four columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 pb-12">
        <div>
          <h3 className="font-bold mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-accent">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent">
                Services
              </Link>
            </li>
            <li>
              <Link href="/lp" className="hover:text-accent">
                Club Membership LP
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Brand</h3>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/wp-content/uploads/2025/04/LogoKisstech-03.png"
            alt="Kisstech logo"
            className="h-12 w-auto"
          />
        </div>

        <div>
          <h3 className="font-bold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="#" className="hover:text-accent" aria-label="Facebook">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6"
              >
                <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.3V12h2.3l-.4 3h-1.9v7A10 10 0 0022 12z" />
              </svg>
            </Link>
            <Link href="#" className="hover:text-accent" aria-label="Twitter">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6"
              >
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.9-2.37 8.6 8.6 0 01-2.73 1.04A4.28 4.28 0 0015.5 4a4.28 4.28 0 00-4.28 4.28c0 .34.04.67.1.99A12.15 12.15 0 013 5.1a4.28 4.28 0 001.33 5.73 4.27 4.27 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.19 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.59 8.59 0 012 19.54 12.11 12.11 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68l-.01-.53A8.34 8.34 0 0022.46 6z" />
              </svg>
            </Link>
            <Link href="#" className="hover:text-accent" aria-label="YouTube">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6"
              >
                <path d="M21.8 8s-.2-1.5-.8-2.2c-.7-.8-1.5-.8-1.9-.8C15.7 5 12 5 12 5h-.1s-3.7 0-7.1.1c-.4 0-1.2 0-1.9.8C2.3 7.5 2.2 9 2.2 9S2 10.8 2 12.6v1.1c0 1.8.2 3.6.2 3.6s.2 1.5.8 2.2c.7.8 1.6.8 2 1 1.5.1 6.8.1 6.8.1s3.7 0 7.1-.1c.4 0 1.2 0 1.9-.8.6-.7.8-2.2.8-2.2s.2-1.8.2-3.6v-1.1c0-1.8-.2-3.6-.2-3.6zm-12 6.1V9.2l5.4 2.5-5.4 2.4z" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="text-xl md:text-3xl font-bold space-y-1 md:space-y-0 md:flex md:space-x-8">
            <span className="block md:inline">Operate</span>
            <span className="hidden md:inline">|</span>
            <span className="block md:inline">Innovate</span>
            <span className="hidden md:inline">|</span>
            <span className="block md:inline">Thrive</span>
          </div>
          <p className="mt-6 md:mt-0 text-sm md:text-base font-semibold uppercase tracking-wide md:text-right">
            Empower Your Business
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-variant-background border-t border-white/20 text-center py-4 text-sm">
        All rights reserved. 2025 Kisstech
      </div>
    </footer>
  );
};

export default Footer;
