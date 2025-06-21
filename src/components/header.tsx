import type { NextPage } from "next";
import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/router";
import Button from "./button";
import Image from "next/image";

export type HeaderType = {
  className?: string;
  group1?: string;
  getAQuote?: string;
  headerTop?: string;
  headerPosition?: string;
  headerGap?: string;
  frameDivWidth?: string;
  frameWidth?: string;
  frameWidth1?: string;
  frameFlex?: string;
  groupIconAlignSelf?: string;
  groupIconOverflow?: string;
  groupIconWidth?: string;
  menuMargin?: string;
  menuWidth?: string;
  homeDisplay?: string;
  homeMinWidth?: string;
  aboutUsFlex?: string;
  aboutUsDisplay?: string;
  aboutUsMinWidth?: string;
  servicesFlex?: string;
  servicesDisplay?: string;
  servicesMinWidth?: string;
  moreDisplay?: string;
  moreMinWidth?: string;
  helpDisplay?: string;
  helpMinWidth?: string;
};

const serviceItems = [
  { name: "Business Phone Bundle", id: "phone" },
  { name: "Company Email", id: "email" },
  { name: "Web Hosting", id: "webHosting" },
  { name: "Website Development", id: "webDevelopment" },
  { name: "Advertising Campaigns", id: "adCampaign" },
];

const aboutUsItems = [
  { name: "About Us", path: "/about-us" },
  { name: "FAQ", path: "/faq" },
];

const Header: NextPage<HeaderType> = ({ className = "", group1 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isAboutUsDropdownOpen, setIsAboutUsDropdownOpen] = useState(false);
  const [isMobileServicesDropdownOpen, setIsMobileServicesDropdownOpen] =
    useState(false);
  const router = useRouter();
  const servicesDropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const aboutUsDropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const onHomeClick = useCallback(() => {
    router.push("/");
  }, [router]);

  const onButtonClick = useCallback(() => {
    router.push("/contact-us");
  }, [router]);

  const onJoinClubClick = useCallback(() => {
    router.push("/join-club");
  }, [router]);

  const onBlogTextClick = useCallback(() => {
    router.push("/blog");
  }, [router]);

  const handleServicesMouseEnter = () => {
    if (servicesDropdownTimeoutRef.current) {
      clearTimeout(servicesDropdownTimeoutRef.current);
    }
    setIsServicesDropdownOpen(true);
  };

  const handleServicesMouseLeave = () => {
    servicesDropdownTimeoutRef.current = setTimeout(() => {
      setIsServicesDropdownOpen(false);
    }, 150);
  };

  const handleServiceClick = (serviceId: string) => {
    router.push(`/services#${serviceId}`);
    setIsMobileServicesDropdownOpen(false);
    setIsServicesDropdownOpen(false);
    setIsMenuOpen(false);
  };

  const handleAboutUsMouseEnter = () => {
    if (aboutUsDropdownTimeoutRef.current) {
      clearTimeout(aboutUsDropdownTimeoutRef.current);
    }
    setIsAboutUsDropdownOpen(true);
  };

  const handleAboutUsMouseLeave = () => {
    aboutUsDropdownTimeoutRef.current = setTimeout(() => {
      setIsAboutUsDropdownOpen(false);
    }, 150);
  };

  const handleAboutUsClick = (path: string) => {
    router.push(path);
    setIsAboutUsDropdownOpen(false);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleRouteChange = () => {
      setIsServicesDropdownOpen(false);
      setIsAboutUsDropdownOpen(false);
    };
    router.events.on("routeChangeStart", handleRouteChange);
    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
      if (servicesDropdownTimeoutRef.current) {
        clearTimeout(servicesDropdownTimeoutRef.current);
      }
      if (aboutUsDropdownTimeoutRef.current) {
        clearTimeout(aboutUsDropdownTimeoutRef.current);
      }
    };
  }, [router.events]);

  const toggleMenu = () => {
    const nextIsMenuOpen = !isMenuOpen;
    setIsMenuOpen(nextIsMenuOpen);
    if (!nextIsMenuOpen) {
      setIsServicesDropdownOpen(false);
      setIsAboutUsDropdownOpen(false);
      setIsMobileServicesDropdownOpen(false);
    }
  };

  const isAboutUsActive =
    router.pathname === "/about-us" || router.pathname === "/faq";

  return (
    <header
      className={`self-stretch bg-main-background overflow-visible flex flex-row items-center justify-between py-4 mq450:px-6 mq750:px-12 px-32 box-border top-[0] z-[99] sticky max-w-full gap-5 shadow-sm ${className}`}
    >
      <div className="w-[296px] flex flex-row items-center justify-start gap-6">
        <div
          className="overflow-hidden cursor-pointer flex flex-col items-start justify-start"
          onClick={onHomeClick}
        >
          <Image
            className="w-auto relative"
            loading="lazy"
            alt="Kisstech Logo"
            src="/group.svg"
            width={60}
            height={30}
          />
        </div>
        {group1 && (
          <div
            className="flex-1 overflow-hidden cursor-pointer flex flex-col items-start justify-start"
            onClick={onHomeClick}
          >
            <Image
              className="self-stretch h-auto relative max-w-full overflow-hidden shrink-0"
              alt=""
              src={group1}
              width={120}
              height={40}
            />
          </div>
        )}
      </div>
      <div className="flex-1 flex items-center justify-end gap-8">
        <nav className="flex flex-row items-center justify-between gap-6 max-w-full mq750:hidden">
          <div
            className="relative"
            onMouseEnter={handleAboutUsMouseEnter}
            onMouseLeave={handleAboutUsMouseLeave}
          >
            <div
              className={`relative font-medium cursor-pointer font-heading-2 whitespace-nowrap flex items-center gap-1 ${isAboutUsActive ? "text-[#3aa9e9]" : "hover:text-[#3aa9e9]"}`}
              onClick={() => router.push("/about-us")}
            >
              About Us
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isAboutUsDropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </div>
            {isAboutUsDropdownOpen && (
              <div
                className="absolute top-full left-0 mt-2 w-60 bg-white rounded-md shadow-lg overflow-hidden z-50 ring-1 ring-black ring-opacity-5"
                onMouseEnter={handleAboutUsMouseEnter}
                onMouseLeave={handleAboutUsMouseLeave}
              >
                <div
                  className="py-1"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="about-us-menu"
                >
                  {aboutUsItems.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => handleAboutUsClick(item.path)}
                      className={`block w-full text-left px-4 py-2 text-sm font-medium font-heading-2 transition-colors duration-150 ${
                        router.pathname === item.path
                          ? "bg-blue-100 text-black"
                          : "text-black bg-white hover:bg-blue-100"
                      }`}
                      role="menuitem"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div
            className="relative"
            onMouseEnter={handleServicesMouseEnter}
            onMouseLeave={handleServicesMouseLeave}
          >
            <div
              className={`relative font-medium cursor-pointer font-heading-2 flex items-center gap-1 ${router.pathname === "/services" ? "text-[#3aa9e9]" : "hover:text-[#3aa9e9]"}`}
              onClick={() => router.push("/services")}
            >
              Services
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isServicesDropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </div>
            {isServicesDropdownOpen && (
              <div
                className="absolute top-full left-0 mt-2 w-60 bg-white rounded-md shadow-lg overflow-hidden z-50 ring-1 ring-black ring-opacity-5"
                onMouseEnter={handleServicesMouseEnter}
                onMouseLeave={handleServicesMouseLeave}
              >
                <div
                  className="py-1"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="options-menu"
                >
                  {serviceItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleServiceClick(item.id)}
                      className="block w-full text-left px-4 py-2 text-sm text-black bg-white hover:bg-blue-100 font-medium font-heading-2 transition-colors duration-150"
                      role="menuitem"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div
            className={`relative font-medium cursor-pointer font-heading-2 ${router.pathname === "/blog" ? "text-[#3aa9e9]" : "hover:text-[#3aa9e9]"}`}
            onClick={onBlogTextClick}
          >
            Blog
          </div>
          <div
            className={`relative font-medium cursor-pointer font-heading-2 ${router.pathname === "/contact-us" ? "text-[#3aa9e9]" : "hover:text-[#3aa9e9]"}`}
            onClick={onButtonClick}
          >
            Contact
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            getAQuote="Join the Club"
            propPadding="14px 30px"
            propBackgroundColor="#ee5a28"
            propMinWidth1="86px"
            propColor="#fff"
            buttonBorder="none"
            getAQuoteDisplay="inline-block"
            onButtonClick={onJoinClubClick}
          />
        </div>

        <button
          className="flex flex-col items-center justify-center cursor-pointer mq750:flex hidden"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <div
            className={`w-6 h-0.5 bg-gray-800 mb-1.5 transition-all ${isMenuOpen ? "transform rotate-45 translate-y-2" : ""}`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-800 mb-1.5 transition-all ${isMenuOpen ? "opacity-0" : ""}`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-800 transition-all ${isMenuOpen ? "transform -rotate-45 -translate-y-2" : ""}`}
          ></div>
        </button>
      </div>
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md py-4 px-5 z-50 hidden mq750:block">
          <nav className="flex flex-col space-y-4">
            {/* About Us Dropdown (Mobile) */}
            <div>
              <button
                onClick={() => setIsAboutUsDropdownOpen(!isAboutUsDropdownOpen)}
                className={`w-full text-left cursor-pointer font-medium font-heading-2 bg-white ${isAboutUsActive ? "text-[#3aa9e9]" : ""} flex justify-between items-center`}
              >
                <span>About Us</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isAboutUsDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>
              {isAboutUsDropdownOpen && (
                <div className="mt-2 pl-4 space-y-2 border-l border-gray-200">
                  {aboutUsItems.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => handleAboutUsClick(item.path)}
                      className={`block w-full text-left text-sm p-1 rounded font-medium font-heading-2 transition-colors duration-150 ${
                        router.pathname === item.path
                          ? "bg-blue-100 text-black"
                          : "text-black bg-white hover:bg-blue-100"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Services Dropdown (Mobile) */}
            <div>
              <button
                onClick={() =>
                  setIsMobileServicesDropdownOpen(!isMobileServicesDropdownOpen)
                }
                className={`w-full text-left cursor-pointer font-medium font-heading-2 bg-white ${router.pathname === "/services" ? "text-[#3aa9e9]" : ""} flex justify-between items-center`}
              >
                <span>Services</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isMobileServicesDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>
              {isMobileServicesDropdownOpen && (
                <div className="mt-2 pl-4 space-y-2 border-l border-gray-200">
                  {serviceItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleServiceClick(item.id)}
                      className="block w-full text-left text-sm p-1 rounded text-black bg-white hover:bg-blue-100 font-medium font-heading-2 transition-colors duration-150"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div
              className={`font-medium cursor-pointer font-heading-2 ${router.pathname === "/blog" ? "text-[#3aa9e9]" : ""}`}
              onClick={() => {
                onBlogTextClick();
                toggleMenu();
              }}
            >
              Blog
            </div>
            <div
              className={`font-medium cursor-pointer font-heading-2 ${router.pathname === "/contact-us" ? "text-[#3aa9e9]" : ""}`}
              onClick={() => {
                onButtonClick();
                toggleMenu();
              }}
            >
              Contact
            </div>

            <div className="flex flex-col space-y-2 pt-2 border-t border-gray-100">
              <Button
                getAQuote="Join the Club"
                propPadding="14px 30px"
                propBackgroundColor="#ee5a28"
                propMinWidth1="86px"
                propColor="#fff"
                buttonBorder="none"
                getAQuoteDisplay="inline-block"
                onButtonClick={() => {
                  onJoinClubClick();
                  toggleMenu();
                }}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
