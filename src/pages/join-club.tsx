import { useState, useEffect, useMemo } from "react";
import type { NextPage } from "next";
import { useRouter } from "next/router";
import Header from "../components/header";
import Footer from "../components/footer";

type Service = {
  id: string;
  name: string;
  cost: number;
  costType: "monthly" | "one-time";
  description: string;
  category: string;
  additionalUsers?: boolean;
  additionalCampaigns?: boolean;
  icon: string;
};

const JoinClub: NextPage = () => {
  const router = useRouter();
  const services: Service[] = useMemo(
    () => [
      {
        id: "ringSuite",
        name: "RingSuite\u2122",
        cost: 25,
        costType: "monthly",
        description:
          "A smarter phone system with voicemail transcription, call routing, and pro features built in.",
        category: "phone",
        icon: "/phone-icon.svg",
      },
      {
        id: "domainMail",
        name: "DomainMail\u2122",
        cost: 25,
        costType: "monthly",
        description:
          "Branded, professional email that helps you look sharp and stay organized.",
        category: "email",
        additionalUsers: true,
        icon: "/email-icon.svg",
      },
      {
        id: "launchPad",
        name: "LaunchPad\u2122",
        cost: 250,
        costType: "one-time",
        description:
          "Professionally built 1\u20135 page website designed for growth. $2000 value with a 2-year Club Membership.",
        category: "webdev",
        icon: "/web-icon.svg",
      },
      {
        id: "flightPath",
        name: "FlightPath\u2122",
        cost: 2500,
        costType: "one-time",
        description:
          "Fully custom website with advanced features and integrations. $8000 value with a 2-year Club Membership.",
        category: "webdev",
        icon: "/web-icon.svg",
      },
      {
        id: "payWise",
        name: "PayWise\u2122",
        cost: 100,
        costType: "monthly",
        description:
          "Automated payroll and CRA filings with direct deposit for up to two employees.",
        category: "payroll",
        icon: "/phone-icon.svg",
      },
      {
        id: "brandKit",
        name: "BrandKit\u2122",
        cost: 1500,
        costType: "one-time",
        description:
          "Custom logo set, templates, and 500 business cards to keep your brand consistent.",
        category: "brand",
        icon: "/web-icon.svg",
      },
      {
        id: "contentPilot",
        name: "ContentPilot\u2122",
        cost: 275,
        costType: "monthly",
        description:
          "12 blog posts and 24 social posts per year to boost SEO and visibility.",
        category: "brand",
        icon: "/hosting-icon.svg",
      },
      {
        id: "adIgnite",
        name: "AdIgnite\u2122",
        cost: 250,
        costType: "one-time",
        description:
          "Fully managed advertising campaigns across major platforms.",
        category: "ads",
        additionalCampaigns: true,
        icon: "/ads-icon.svg",
      },
      {
        id: "adBlaze",
        name: "AdBlaze\u2122",
        cost: 1200,
        costType: "one-time",
        description:
          "15 image assets and 25 copy assets professionally created for your ads.",
        category: "ads",
        icon: "/ads-icon.svg",
      },
      {
        id: "adFuel",
        name: "AdFuel\u2122",
        cost: 0,
        costType: "monthly",
        description:
          "Set your monthly ad spend budget \u2013 every dollar goes directly to the advertising platforms (minimum $250/month).",
        category: "ads",
        icon: "/ads-icon.svg",
      },
    ],
    [],
  );

  const categories = useMemo(
    () => [
      { id: "phone", label: "Phone", icon: "/phone-icon.svg" },
      { id: "email", label: "Email", icon: "/email-icon.svg" },
      { id: "webdev", label: "Web Dev", icon: "/web-icon.svg" },
      { id: "brand", label: "Create Your Brand", icon: "/web-icon.svg" },
      { id: "ads", label: "Be Discovered", icon: "/ads-icon.svg" },
      { id: "payroll", label: "Payroll & Accounting", icon: "/hosting-icon.svg" },
    ],
    [],
  );

  const [selectedServices, setSelectedServices] = useState<Record<string, boolean>>(
    () =>
      services.reduce((acc, service) => {
        acc[service.id] = false;
        return acc;
      }, {} as Record<string, boolean>),
  );
  const [emailUsers, setEmailUsers] = useState<number>(5);
  const [campaigns, setCampaigns] = useState<number>(1);
  const [adSpend, setAdSpend] = useState<number>(250);
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  // Service definitions are stable so this only runs once

  // Delay visibility for a nice fade-in effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Effect to pre-select a service based on query parameter
  useEffect(() => {
    if (router.isReady) {
      const preselectId = router.query.preselect;
      if (
        preselectId &&
        typeof preselectId === "string" &&
        services.some((s) => s.id === preselectId)
      ) {
        setSelectedServices((prev) => ({
          ...prev,
          [preselectId]: true,
        }));
      }
    }
  }, [router.isReady, router.query.preselect, services]);

  // Scroll spy effect to highlight active section in sidebar
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px', // Trigger when section is 20% from top
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all category sections
    categories.forEach((category) => {
      const element = document.getElementById(category.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [categories]);

  // Handle smooth scrolling when clicking sidebar links
  const handleSidebarClick = (e: React.MouseEvent<HTMLAnchorElement>, categoryId: string) => {
    e.preventDefault();
    const element = document.getElementById(categoryId);
    if (element) {
      // Calculate offset to account for sticky header and provide better positioning
      const headerHeight = 80; // Approximate height of sticky header
      const additionalOffset = 40; // Extra space for better visual positioning
      const elementPosition = element.offsetTop - headerHeight - additionalOffset;

      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  // Toggle service selection
  const toggleService = (id: string) => {
    setSelectedServices((prev) => {
      const newState = {
        ...prev,
        [id]: !prev[id],
      };

      // Special case: When selecting AdFuel, automatically select AdIgnite if not already selected
      if (id === "adFuel" && !prev[id] && !prev["adIgnite"]) {
        newState["adIgnite"] = true;
        // Set campaigns to 1 if not already set when auto-selecting AdIgnite
        if (campaigns === 0) {
          setCampaigns(1);
        }
      }

      return newState;
    });
  };

  // Calculate monthly total
  const calculateMonthlyTotal = () => {
    let total = 125; // Base membership
    services.forEach((service) => {
      if (service.costType === "monthly" && selectedServices[service.id]) {
        if (service.id === "domainMail") {
          // Special case for email: base price for up to 5 users, then +$5 per additional user
          total += service.cost;
          if (emailUsers > 5) {
            total += (emailUsers - 5) * 5;
          }
        } else if (service.id === "adFuel") {
          // Special case for AdFuel: ad spend multiplied by number of campaigns
          total += adSpend * campaigns;
        } else {
          total += service.cost;
        }
      }
    });
    return total;
  };

  // Calculate one-time costs
  const calculateOneTimeTotal = () => {
    let total = 0;
    services.forEach((service) => {
      if (service.costType === "one-time" && selectedServices[service.id]) {
        if (service.id === "adIgnite") {
          total += service.cost * campaigns;
        } else {
          total += service.cost;
        }
      }
    });
    return total;
  };

  // Proceed to checkout
  const handleContinueToCheckout = () => {
    // Store selections in URL query params
    const query = {
      ...selectedServices,
      emailUsers,
      campaigns,
      adSpend,
      monthlyTotal: calculateMonthlyTotal(),
      oneTimeTotal: calculateOneTimeTotal(),
    };

    router.push({
      pathname: "/join-club-checkout",
      query,
    });
  };

  // Animation classes based on visibility state
  const fadeIn = isVisible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-4";
  const fadeInDelay1 = isVisible
    ? "opacity-100 translate-y-0 delay-100"
    : "opacity-0 translate-y-4";
  const fadeInDelay3 = isVisible
    ? "opacity-100 translate-y-0 delay-300"
    : "opacity-0 translate-y-4";

  return (
    <div className="bg-white">
      <Header />

      <main className="w-full" style={{ minHeight: "60vh" }}>
        {/* Hero Section */}
        <section
          className="self-stretch overflow-hidden flex flex-col items-center justify-center py-20 px-5 box-border gap-8 max-w-full text-center relative"
          style={{
            backgroundImage: `url('/wp-content/uploads/2025/04/20250416_2252_Handshake-of-Partnership_simple_compose_01js0ter3weaktxhq13rfy1fy4-copy.jpg')`,
            backgroundSize: '100%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >

          <div
            className={`max-w-4xl mx-auto transition-all duration-500 ease-out ${fadeIn} relative z-10 bg-black/60 rounded-xl p-8 backdrop-blur-sm`}
          >
            <h1 className="m-0 text-29xl font-bold text-white leading-[1.2] mb-6 mq750:text-19xl mq450:text-15xl font-heading-2">
              Running a Business Is Hard Enough—Let Us Handle the Tech.
            </h1>

            <p className="m-0 text-lg text-white/90 leading-[1.6] max-w-2xl mx-auto mb-8 font-body-body-2">
              Welcome to the KISSTECH Club, a stress-free, one-stop solution for
              your business technology. No more vendor juggling or hidden fees.
            </p>

            <p className="text-xl font-medium text-white mb-8 font-body-body-2">
              For just $125/month, you&apos;ll be part of the KISSTECH Club—your
              gateway to flexible, affordable tech services that keep your
              business running smoothly.
            </p>
          </div>

          {/* Scroll indicator */}
          <div
            className="animate-bounce mx-auto w-10 h-10 mt-10 cursor-pointer"
            onClick={() => {
              const element = document.getElementById('service-selection');
              if (element) {
                const headerHeight = 80; // Approximate height of sticky header
                const additionalOffset = 40; // Extra space for better visual positioning
                const elementPosition = element.offsetTop - headerHeight - additionalOffset;

                window.scrollTo({
                  top: elementPosition,
                  behavior: 'smooth'
                });
              }
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-10 h-10 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </section>

        {/* Service Selection Section */}
        <section id="service-selection" className="self-stretch bg-white py-16 px-5 flex flex-col items-center">
          <div className="max-w-5xl w-full mx-auto">
            <div
              className={`transition-all duration-500 ease-out ${fadeInDelay1}`}
            >
              <div
                id="club-membership"
                className="bg-main-background p-6 rounded-xl mb-10 border-l-4 border-accent shadow-sm"
              >
                <h2 className="text-3xl font-bold text-variant-background mb-4 font-heading-2">
                  Your Base Club Membership
                </h2>
                <div className="flex flex-wrap justify-between items-center">
                  <div className="max-w-2xl">
                    <p className="text-lg text-text mb-2 font-body-body-2">
                      Your base membership unlocks access to our team, 24/7
                      support, and members-only pricing on the services below.
                    </p>
                  </div>
                  <div className="text-3xl font-bold text-tomato">
                    $125
                    <span className="text-lg font-medium font-body-body-2">
                      /month
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-variant-background mb-6 text-center font-heading-2">
              Choose Your Additional Services
            </h2>

            <div className="flex gap-8 mq750:flex-col">
              <aside className="block w-64 mq750:hidden">
                <nav className="sticky top-24 space-y-2">
                  {categories.map((c) => {
                    const isActive = activeSection === c.id;
                    return (
                      <a
                        key={c.id}
                        href={`#${c.id}`}
                        onClick={(e) => handleSidebarClick(e, c.id)}
                        className={`group flex items-center gap-2.5 px-3 py-2.5 rounded-lg border shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 ${isActive
                          ? "bg-accent/10 border-accent/40 shadow-md -translate-y-1"
                          : "bg-white border-gray-200 hover:border-accent/30"
                          }`}
                      >
                        <div className={`flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center transition-colors duration-300 ${isActive ? "bg-accent/20" : "bg-main-background group-hover:bg-accent/10"
                          }`}>
                          <div
                            className={`w-4 h-4 transition-colors duration-300 ${isActive ? "text-accent" : ""}`}
                            style={{
                              backgroundColor: "currentColor",
                              maskImage: `url(${c.icon})`,
                              maskSize: "contain",
                              maskRepeat: "no-repeat",
                              WebkitMaskImage: `url(${c.icon})`,
                              WebkitMaskSize: "contain",
                              WebkitMaskRepeat: "no-repeat",
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`text-sm font-medium transition-colors duration-300 font-heading-2 ${isActive ? "text-accent" : "text-variant-background group-hover:text-accent"
                            }`}>
                            {c.label}
                          </h3>
                        </div>
                        <div className={`flex-shrink-0 transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}>
                          <svg
                            className="w-3.5 h-3.5 text-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </a>
                    );
                  })}
                </nav>
              </aside>
              <div className="flex-1">
                {categories.map((c) => (
                  <div key={c.id} id={c.id} className="mb-12">
                    <h3 className="text-2xl font-bold text-variant-background mb-4 font-heading-2">
                      {c.label}
                    </h3>
                    <div className="grid gap-8 sm:grid-cols-2">
                      {services
                        .filter((s) => s.category === c.id)
                        .map((service) => (
                          <div
                            key={service.id}
                            className={`bg-white rounded-xl border-2 ${selectedServices[service.id]
                              ? "border-accent/50 border-l-4 border-l-accent"
                              : "border-border-2/90"
                              } overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform`}
                          >
                            <div
                              className={`py-8 px-6 cursor-pointer ${selectedServices[service.id] ? "bg-green-100" : "hover:bg-main-background/50"}`}
                              onClick={() => toggleService(service.id)}
                            >
                              <div className="flex justify-between items-start gap-4">
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedServices[service.id]
                                      ? "border-accent bg-accent/10"
                                      : "border-gray-300"
                                      }`}
                                  >
                                    {selectedServices[service.id] && (
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-accent">
                                        <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                                      </svg>
                                    )}
                                  </div>
                                  <div
                                    className="w-5 h-5 shrink-0"
                                    style={{
                                      backgroundColor: "black",
                                      maskImage: `url(${service.icon})`,
                                      maskSize: "contain",
                                      maskRepeat: "no-repeat",
                                      WebkitMaskImage: `url(${service.icon})`,
                                      WebkitMaskSize: "contain",
                                      WebkitMaskRepeat: "no-repeat",
                                    }}
                                  />
                                  <h4 className="font-medium text-variant-background font-heading-2">
                                    {service.name}
                                  </h4>
                                </div>
                                <div className="text-lg font-bold text-accent whitespace-nowrap">
                                  ${service.cost}
                                  <span className="text-xs font-medium ml-1 font-body-body-2">
                                    {service.costType === "monthly" ? "/mo" : " one-time"}
                                  </span>
                                </div>
                              </div>
                              <p className="mt-3 text-sm text-text font-body-body-2">{service.description}</p>

                              {selectedServices[service.id] && (
                                <div className="mt-4">
                                  {service.additionalUsers && (
                                    <div className="pb-2">
                                      <label className="block text-sm font-medium text-text mb-2 font-body-body-2">
                                        Number of Email Users{' '}
                                        <span className="text-xs text-text font-body-body-2">(First 5 included, +$5/month each additional)</span>
                                      </label>
                                      <div className="flex items-center">
                                        <button
                                          className="w-8 h-8 rounded-full bg-white border border-border-2 flex items-center justify-center hover:bg-white/90 disabled:opacity-50 font-body-body-2"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setEmailUsers((prev) => Math.max(5, prev - 1));
                                          }}
                                          disabled={emailUsers <= 5}
                                        >
                                          <span className="text-accent font-body-body-2">-</span>
                                        </button>
                                        <span className="mx-4 font-medium font-body-body-2">{emailUsers}</span>
                                        <button
                                          className="w-8 h-8 rounded-full bg-white border border-border-2 flex items-center justify-center hover:bg-white/90 font-body-body-2"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setEmailUsers((prev) => prev + 1);
                                          }}
                                        >
                                          <span className="text-accent font-body-body-2">+</span>
                                        </button>
                                      </div>
                                    </div>
                                  )}

                                  {service.additionalCampaigns && (
                                    <div className="pb-2">
                                      <label className="block text-sm font-medium text-text mb-2 font-body-body-2">
                                        Number of Campaigns{' '}
                                        <span className="text-xs text-text font-body-body-2">($250 per campaign)</span>
                                      </label>
                                      <div className="flex items-center">
                                        <button
                                          className="w-8 h-8 rounded-full bg-white border border-border-2 flex items-center justify-center hover:bg-white/90 disabled:opacity-50 font-body-body-2"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setCampaigns((prev) => Math.max(1, prev - 1));
                                          }}
                                          disabled={campaigns <= 1}
                                        >
                                          <span className="text-accent font-body-body-2">-</span>
                                        </button>
                                        <span className="mx-4 font-medium font-body-body-2">{campaigns}</span>
                                        <button
                                          className="w-8 h-8 rounded-full bg-white border border-border-2 flex items-center justify-center hover:bg-white/90 font-body-body-2"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setCampaigns((prev) => prev + 1);
                                          }}
                                        >
                                          <span className="text-accent font-body-body-2">+</span>
                                        </button>
                                      </div>
                                      <p className="mt-2 text-xs text-text font-body-body-2">
                                        <span className="font-medium">Note:</span> This will be multiplied by your monthly ad spend below.
                                      </p>
                                    </div>
                                  )}

                                  {service.id === "adFuel" && (
                                    <div className="pb-2">
                                      <label className="block text-sm font-medium text-text mb-2 font-body-body-2">
                                        Monthly Ad Spend{' '}
                                        <span className="text-xs text-text font-body-body-2">(Minimum $250/month)</span>
                                      </label>
                                      <div className="flex items-center gap-3">
                                        <button
                                          className="w-8 h-8 rounded-full bg-white border border-border-2 flex items-center justify-center hover:bg-white/90 disabled:opacity-50 font-body-body-2"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setAdSpend((prev) => Math.max(250, prev - 50));
                                          }}
                                          disabled={adSpend <= 250}
                                        >
                                          <span className="text-accent font-body-body-2">-</span>
                                        </button>
                                        <div className="flex items-center bg-white border border-border-2 rounded-md">
                                          <span className="pl-3 text-accent font-body-body-2">$</span>
                                          <input
                                            type="number"
                                            value={adSpend}
                                            min="250"
                                            step="50"
                                            className="w-20 px-1 py-1 text-center font-medium font-body-body-2 border-0 outline-none"
                                            onClick={(e) => e.stopPropagation()}
                                            onChange={(e) => {
                                              e.stopPropagation();
                                              const value = parseInt(e.target.value) || 250;
                                              setAdSpend(Math.max(250, value));
                                            }}
                                          />
                                        </div>
                                        <button
                                          className="w-8 h-8 rounded-full bg-white border border-border-2 flex items-center justify-center hover:bg-white/90 font-body-body-2"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setAdSpend((prev) => prev + 50);
                                          }}
                                        >
                                          <span className="text-accent font-body-body-2">+</span>
                                        </button>
                                      </div>
                                      <p className="mt-2 text-xs text-text font-body-body-2">
                                        <span className="font-medium">Total monthly cost:</span> ${adSpend} × {campaigns} campaign{campaigns > 1 ? 's' : ''} = ${adSpend * campaigns}/month
                                      </p>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integration Explanation Section */}
        {Object.values(selectedServices).some(Boolean) && (
          <section
            className={`self-stretch bg-main-background py-14 px-5 transition-all duration-500 ease-out ${fadeInDelay3}`}
          >
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-variant-background mb-6 font-heading-2">
                Why These Services Work Best Together
              </h2>
              <p className="text-lg text-text font-body-body-2">
                All of our KISSTECH Club services are designed to work seamlessly,
                saving you from juggling multiple vendors. Imagine having your
                phones, emails, website, and ads all under one roof—stress-free
                and easy to manage.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-6 mq750:grid-cols-1">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-12 h-12 text-accent mx-auto mb-4"
                  >
                    <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
                  </svg>
                  <h3 className="text-xl font-bold text-variant-background mb-2 font-heading-2">
                    Single Support Team
                  </h3>
                  <p className="text-text font-body-body-2">
                    One call resolves all your tech issues, no matter the service
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-12 h-12 text-accent mx-auto mb-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <h3 className="text-xl font-bold text-variant-background mb-2 font-heading-2">
                    Unified Security
                  </h3>
                  <p className="text-text font-body-body-2">
                    Integrated protection across all your business technology
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-12 h-12 text-accent mx-auto mb-4"
                  >
                    <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z" />
                  </svg>
                  <h3 className="text-xl font-bold text-variant-background mb-2 font-heading-2">
                    Optimized Growth
                  </h3>
                  <p className="text-text font-body-body-2">
                    Services that scale with your business needs
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Pricing Summary Section - Fixed at bottom on scroll */}
      <section className="self-stretch bg-white sticky bottom-0 border-t border-border-2 shadow-md py-4 px-5 z-40">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-12 gap-4 items-center relative">
            {/* Left Column: Plan Title & Base Membership */}
            <div className="col-span-4 lg:col-span-5 pr-6 mq750:col-span-12 mq750:pr-0">
              <h2 className="text-xl font-bold text-variant-background mb-1 font-heading-2">
                Your Club Plan
              </h2>
              <div className="flex items-center flex-wrap gap-2 mq750:hidden">
                <span className="text-sm text-text font-body-body-2">
                  Base Membership:
                </span>
                <span className="text-sm font-medium font-body-body-2">
                  $125/month
                </span>
                {services.some((s) => selectedServices[s.id]) && (
                  <span className="text-xs bg-accent/10 text-accent rounded-full px-2 py-0.5 font-body-body-2">
                    + {services.filter((s) => selectedServices[s.id]).length}{" "}
                    services
                  </span>
                )}
              </div>
            </div>

            {/* Divider (Only visible on desktop) */}
            <div className="absolute left-1/3 top-1/2 transform -translate-y-1/2 h-12 w-px bg-border-2 mq750:hidden"></div>

            {/* Middle Column: Selected Services */}
            <div className="col-span-4 lg:col-span-3 px-6 mq750:hidden">
              <div className="relative">
                {services.some((s) => selectedServices[s.id]) ? (
                  <>
                    <div className="text-xs uppercase tracking-wider text-text/70 mb-1 font-body-body-2">
                      Selected Services
                    </div>
                    <div className="flex flex-col gap-1 max-h-12 overflow-y-auto custom-scrollbar">
                      {services
                        .filter((s) => selectedServices[s.id])
                        .map((service) => (
                          <div
                            key={service.id}
                            className="flex items-center justify-between text-sm"
                          >
                            <span className="text-text truncate max-w-[90px] font-body-body-2">
                              {service.name}
                            </span>
                            <span className="font-medium whitespace-nowrap text-accent font-body-body-2">
                              {service.id === "domainMail" && emailUsers > 5
                                ? `$${service.cost}+$${(emailUsers - 5) * 5}/mo`
                                : service.id === "adIgnite" && campaigns > 1
                                  ? `$${service.cost * campaigns}`
                                  : service.id === "adFuel"
                                    ? `$${adSpend * campaigns}/mo`
                                    : `$${service.cost}${service.costType === "monthly" ? "/mo" : ""}`}
                            </span>
                          </div>
                        ))}
                    </div>

                    <style jsx>{`
                      .custom-scrollbar::-webkit-scrollbar {
                        width: 4px;
                        height: 4px;
                      }
                      .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: #d0dbff;
                        border-radius: 4px;
                      }
                      .custom-scrollbar::-webkit-scrollbar-track {
                        background: transparent;
                      }
                    `}</style>
                  </>
                ) : (
                  <div className="h-12 flex items-center">
                    <div className="text-sm text-text/70 italic font-body-body-2">
                      No additional services selected
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Divider (Only visible on desktop) */}
            <div className="absolute right-1/3 top-1/2 transform -translate-y-1/2 h-12 w-px bg-border-2 mq750:hidden"></div>

            {/* Right Column: Totals and Button */}
            <div className="col-span-4 flex justify-end items-center gap-4 pl-6 mq750:col-span-12 mq750:pl-0 mq750:justify-between">
              <div className="flex flex-col items-end gap-x-6 gap-y-1 mq750:flex-row mq750:items-center">
                <div className="flex flex-col items-end">
                  <div className="text-xs uppercase tracking-wider text-text/70 mb-0.5 font-body-body-2">
                    Monthly
                  </div>
                  <div className="text-xl font-bold text-accent">
                    ${calculateMonthlyTotal()}/mo
                  </div>
                </div>

                {calculateOneTimeTotal() > 0 && (
                  <div className="flex flex-col items-end">
                    <div className="text-xs uppercase tracking-wider text-text/70 mb-0.5 font-body-body-2">
                      One-Time
                    </div>
                    <div className="text-lg font-bold text-tomato">
                      ${calculateOneTimeTotal()}
                    </div>
                  </div>
                )}
              </div>

              <div className="shrink-0">
                <button
                  className={`rounded-80xl transition-all duration-300 bg-tomato hover:bg-tomato/90 text-white py-2.5 px-5 font-medium flex items-center gap-2 shadow-sm hover:shadow font-body-body-2 ${!services.some((s) => selectedServices[s.id])
                    ? "opacity-90"
                    : ""
                    }`}
                  onClick={handleContinueToCheckout}
                >
                  <span className="font-body-body-2">Checkout</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile View: Selected Services Summary */}
          <div className="hidden mt-2 mb-1 mq750:block">
            {services.some((s) => selectedServices[s.id]) ? (
              <div className="overflow-x-auto whitespace-nowrap hide-scrollbar -mx-2 px-2">
                <div className="flex gap-x-3 text-xs pb-1">
                  {services
                    .filter((s) => selectedServices[s.id])
                    .map((service) => (
                      <div
                        key={service.id}
                        className="flex items-center gap-1 bg-main-background px-2 py-1 rounded-full"
                      >
                        <span className="font-body-body-2">
                          {service.name}:
                        </span>
                        <span className="font-medium text-accent font-body-body-2">
                          $
                          {service.id === "domainMail" && emailUsers > 5
                            ? `${service.cost}+${(emailUsers - 5) * 5}`
                            : service.id === "adIgnite" && campaigns > 1
                              ? `${service.cost * campaigns}`
                              : service.id === "adFuel"
                                ? `${adSpend * campaigns}`
                                : `${service.cost}`}
                        </span>
                      </div>
                    ))}
                </div>

                <style jsx>{`
                  .hide-scrollbar {
                    -ms-overflow-style: none; /* IE and Edge */
                    scrollbar-width: none; /* Firefox */
                  }
                  .hide-scrollbar::-webkit-scrollbar {
                    display: none; /* Chrome, Safari, Opera */
                  }
                `}</style>
              </div>
            ) : (
              <div className="text-xs text-text/70 italic mb-1 font-body-body-2">
                Base membership only
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export const getServerSideProps = async () => {
  return { notFound: true };
};

export default JoinClub;
