import Link from "next/link";
import { FC } from "react";
import Image from "next/image";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "#",
    label: "Services",
    submenu: [
      { href: "/domainmail", label: "DomainMail" },
      { href: "/ringsuite", label: "RingSuite" },
      { href: "/contentpilot", label: "ContentPilot" },
      { href: "/paywise", label: "PayWise" },
      { href: "/ad-services", label: "Ad Services" },
      { href: "/brandkit", label: "BrandKit" },
      { href: "/web-solutions", label: "Web Solutions" },
    ],
  },
  { href: "/join-club", label: "Club Membership" },
];

const FacebookIcon = () => (
    <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
);

const XIcon = () => (
    <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
);

const YouTubeIcon = () => (
    <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M21.582 6.186a2.123 2.123 0 00-1.503-1.503C18.57 4.5 12 4.5 12 4.5s-6.57 0-8.079.183c-.6.16-1.14.542-1.503 1.503C2.25 7.695 2.25 12 2.25 12s0 4.305.168 5.814a2.123 2.123 0 001.503 1.503C5.43 19.5 12 19.5 12 19.5s6.57 0 8.079-.183a2.123 2.123 0 001.503-1.503C21.75 16.305 21.75 12 21.75 12s0-4.305-.168-5.814zM9.75 15.562V8.438L15.75 12l-6 3.562z" /></svg>
);

const SOCIAL_LINKS = [
  { platform: "facebook", href: "#", icon: <FacebookIcon /> },
  { platform: "twitter", href: "#", icon: <XIcon /> },
  { platform: "youtube", href: "#", icon: <YouTubeIcon /> },
];

const Footer: FC = () => {
  return (
    <footer className="bg-[#2A3A8C] text-white">
      <div className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Navigation */}
          <div className="lg:col-span-1">
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item, index) => (
                <li key={index}>
                  <Link href={item.href} legacyBehavior>
                    <a className="hover:opacity-80 transition-opacity">
                      {item.label}
                    </a>
                  </Link>
                  {item.submenu && (
                    <ul className="mt-2 ml-4 list-disc space-y-2 pl-4">
                      {item.submenu.map((subItem, subIndex) => (
                        <li key={subIndex}>
                          <Link href={subItem.href} legacyBehavior>
                            <a className="hover:opacity-80 transition-opacity">
                              {subItem.label}
                            </a>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Logo */}
          <div className="lg:col-span-1 flex items-center justify-center lg:justify-center">
            <Image
              loading="lazy"
              decoding="async"
              width="192"
              height="33"
              src="/wp-content/uploads/2025/04/LogoKisstech-03.png"
              alt="Kisstech Logo"
              className="brightness-0 invert"
            />
          </div>

          {/* Column 3: Social Icons */}
          <div className="lg:col-span-1 flex items-center justify-center lg:justify-center">
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-[#2A3A8C] hover:bg-gray-200 transition-colors"
                  title={`Follow on ${social.platform}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Copyright */}
          <div className="lg:col-span-1 flex items-center justify-center lg:justify-end">
            <p className="text-sm">All rights reserved. 2025 Kisstech</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
