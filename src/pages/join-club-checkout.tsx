import { useState, useEffect } from "react";
import type { NextPage } from "next";
import { useRouter } from "next/router";
import Header from "../components/header";
import Footer from "../components/footer";

type Service = {
  id: string;
  name: string;
  cost: number;
  costType: "monthly" | "one-time";
};

const services: Service[] = [
  { id: "ringSuite", name: "RingSuite™", cost: 25, costType: "monthly" },
  { id: "domainMail", name: "DomainMail™", cost: 25, costType: "monthly" },
  { id: "launchPad", name: "LaunchPad™", cost: 250, costType: "one-time" },
  { id: "flightPath", name: "FlightPath™", cost: 2500, costType: "one-time" },
  { id: "payWise", name: "PayWise™", cost: 100, costType: "monthly" },
  { id: "brandKit", name: "BrandKit™", cost: 1500, costType: "one-time" },
  { id: "contentPilot", name: "ContentPilot™", cost: 275, costType: "monthly" },
  { id: "adIgnite", name: "AdIgnite™", cost: 250, costType: "one-time" },
  { id: "adBlaze", name: "AdBlaze™", cost: 1200, costType: "one-time" },
  { id: "adFuel", name: "AdFuel™", cost: 0, costType: "monthly" },
];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const getServerSideProps = async () => {
  return { notFound: true };
};

const JoinClubCheckout: NextPage = () => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    // Contact/Payment Info
    name: "",
    businessName: "",
    email: "",
    phone: "",
    // paymentMethod: "creditCard", // Removed payment method
    agreeTerms: false,
    // Plan Details (initialized)
    planDetails: {
      selectedRingSuite: false,
      selectedDomainMail: false,
      selectedLaunchPad: false,
      selectedFlightPath: false,
      selectedPayWise: false,
      selectedBrandKit: false,
      selectedContentPilot: false,
      selectedAdIgnite: false,
      selectedAdBlaze: false,
      selectedAdFuel: false,
      emailUsers: null as number | null,
      campaigns: null as number | null,
      adSpend: null as number | null,
      monthlyTotal: null as number | null,
      oneTimeTotal: null as number | null,
    },
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Get the selected services from URL query params (still used for display)
  const {
    ringSuite: queryRingSuite,
    domainMail: queryDomainMail,
    launchPad: queryLaunchPad,
    flightPath: queryFlightPath,
    payWise: queryPayWise,
    brandKit: queryBrandKit,
    contentPilot: queryContentPilot,
    adIgnite: queryAdIgnite,
    adBlaze: queryAdBlaze,
    adFuel: queryAdFuel,
    emailUsers: queryEmailUsers,
    campaigns: queryCampaigns,
    adSpend: queryAdSpend,
    monthlyTotal: queryMonthlyTotal,
    oneTimeTotal: queryOneTimeTotal,
  } = router.query;

  // Effect to populate planDetails in formData when query params are ready
  useEffect(() => {
    if (router.isReady) {
      const getNumber = (val: string | string[] | undefined): number | null => {
        if (typeof val === "string" && !isNaN(Number(val))) {
          return Number(val);
        }
        return null;
      };

      setFormData((prevData) => ({
        ...prevData,
        planDetails: {
          selectedRingSuite: queryRingSuite === "true",
          selectedDomainMail: queryDomainMail === "true",
          selectedLaunchPad: queryLaunchPad === "true",
          selectedFlightPath: queryFlightPath === "true",
          selectedPayWise: queryPayWise === "true",
          selectedBrandKit: queryBrandKit === "true",
          selectedContentPilot: queryContentPilot === "true",
          selectedAdIgnite: queryAdIgnite === "true",
          selectedAdBlaze: queryAdBlaze === "true",
          selectedAdFuel: queryAdFuel === "true",
          emailUsers: getNumber(queryEmailUsers),
          campaigns: getNumber(queryCampaigns),
          adSpend: getNumber(queryAdSpend),
          monthlyTotal: getNumber(queryMonthlyTotal),
          oneTimeTotal: getNumber(queryOneTimeTotal),
        },
      }));
    }
  }, [
    router.isReady,
    queryRingSuite,
    queryDomainMail,
    queryLaunchPad,
    queryFlightPath,
    queryPayWise,
    queryBrandKit,
    queryContentPilot,
    queryAdIgnite,
    queryAdBlaze,
    queryAdFuel,
    queryEmailUsers,
    queryCampaigns,
    queryAdSpend,
    queryMonthlyTotal,
    queryOneTimeTotal,
  ]);

  // Delay visibility for a nice fade-in effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    // Clear error when field is changed
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: "",
      });
    }
  };

  // Validate form
  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (!formData.businessName.trim()) {
      errors.businessName = "Business name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    }

    if (!formData.agreeTerms) {
      errors.agreeTerms = "You must agree to the terms and conditions";
    }

    return errors;
  };

  // Handle form submission with event
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processFormSubmission();
  };

  // Process the form submission
  const processFormSubmission = async () => {
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setFormErrors({}); // Clear previous errors

    try {
      const response = await fetch("https://join.kisstech.ca/", {
        // Target endpoint
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Check if the request was successful (status code 2xx)
      if (!response.ok) {
        // Try to get error message from response body, otherwise use status text
        let errorMsg = response.statusText;
        try {
          const errorResult = await response.json();
          errorMsg = errorResult.error || errorMsg;
        } catch /* istanbul ignore next */ {
          // Remove the catch binding entirely
          // Ignore if response body is not JSON
          // Added istanbul ignore as this catch block is hard to test reliably
        }
        throw new Error(`API Error (${response.status}): ${errorMsg}`);
      }

      // Assuming the API returns { success: true } or similar on success
      const result = await response.json();

      if (!result.success) {
        // Handle application-level errors reported by the API
        throw new Error(
          result.error || "API reported an issue with the submission.",
        );
      }

      // Submission was successful on the backend

      // Trigger Google Ads Conversion Event
      const conversionValue =
        (formData.planDetails.monthlyTotal ?? 0) +
        (formData.planDetails.oneTimeTotal ?? 0);
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "conversion", {
          send_to: "AW-16966034732/btqOCPSo97EaEKzKhJo",
          value: conversionValue,
          currency: "CAD",
        });
      }

      setIsSuccess(true);

      // Redirect to home page after success
      setTimeout(() => {
        router.push("/");
      }, 4000);
    } catch (error: unknown) {
      // Changed type from 'any' to 'unknown'
      console.error("Form submission error:", error);
      // Display a generic error or the specific error from the catch block
      // Check if error is an instance of Error before accessing message
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.";
      setFormErrors({ submit: message });
    } finally {
      // Ensure isSubmitting is set to false regardless of success or failure
      setIsSubmitting(false);
    }
  };

  // Animation classes based on visibility state
  const fadeIn = isVisible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-4";
  const fadeInDelay1 = isVisible
    ? "opacity-100 translate-y-0 delay-100"
    : "opacity-0 translate-y-4";

  return (
    <div className="bg-white">
      <Header />

      <main className="w-full" style={{ minHeight: "60vh" }}>
        {/* Page Content */}
        <section
          className="self-stretch overflow-hidden flex flex-col items-center justify-center py-20 px-5 box-border gap-8 max-w-full relative"
          style={{
            backgroundImage: `url('/wp-content/uploads/2025/04/20250416_2252_Handshake-of-Partnership_simple_compose_01js0ter3weaktxhq13rfy1fy4-copy.jpg')`,
            backgroundSize: '100%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Light overlay for better content readability */}
          <div className="absolute inset-0 bg-white/40"></div>
          <div
            className={`max-w-3xl w-full mx-auto transition-all duration-500 ease-out ${fadeIn} relative z-10`}
          >
            {isSuccess ? (
              <div className="text-center">
                <div className="bg-white p-10 rounded-xl shadow-sm">
                  <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-12 h-12 text-accent"
                    >
                      <path
                        fillRule="evenodd"
                        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h1 className="text-29xl font-bold text-variant-background mb-6 mq750:text-19xl mq450:text-15xl font-heading-2">
                    Welcome to the Club!
                  </h1>
                  <p className="text-lg text-text mb-6 font-body-body-2">
                    Thank you for joining the KISSTECH Club! We&apos;ve sent a
                    confirmation email to {formData.email}. Our team will be in
                    touch shortly to set up your services.
                  </p>
                  <p className="text-accent font-medium font-body-body-2">
                    Redirecting you to the homepage...
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <h1 className="text-29xl font-bold text-variant-background mb-4 mq750:text-19xl mq450:text-15xl font-heading-2">
                    You&apos;re Moments Away from Joining the KISSTECH Club!
                  </h1>
                  <p className="text-lg text-white font-body-body-2">
                    Review your selections below. We&apos;ll handle the rest—your
                    tech worries are about to become history!
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mq750:grid-cols-1">
                  {/* Order Summary */}
                  <div
                    className={`transition-all duration-500 ease-out ${fadeInDelay1}`}
                  >
                    <div className="bg-white p-6 rounded-xl border border-border-1 shadow-sm">
                      <h2 className="text-xl font-bold text-variant-background mb-4 font-heading-2">
                        Your Club Plan
                      </h2>

                      <div className="space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-border-2">
                          <span className="font-medium font-body-body-2">
                            Base Membership
                          </span>
                          <span className="font-body-body-2">$125/month</span>
                        </div>

                        {/* Selected services */}
                        {services.map((s) => {
                          const selected = router.query[s.id] === "true";
                          if (!selected) return null;
                          let costLabel = s.costType === "monthly" ? `$${s.cost}/month` : `$${s.cost} (one-time)`;
                          if (s.id === "domainMail") {
                            costLabel = Number(queryEmailUsers) > 5
                              ? `$25 + $${(Number(queryEmailUsers) - 5) * 5}/month`
                              : "$25/month";
                          }
                          if (s.id === "adIgnite") {
                            costLabel = `$${Number(queryCampaigns) * 250} (one-time)`;
                          }
                          if (s.id === "adFuel") {
                            const adSpendAmount = Number(queryAdSpend) || 250;
                            const campaignCount = Number(queryCampaigns) || 1;
                            costLabel = `$${adSpendAmount * campaignCount}/month`;
                          }
                          return (
                            <div key={s.id} className="flex justify-between items-center pb-2 border-b border-border-2">
                              <span className="font-body-body-2">{s.name}</span>
                              <span className="font-body-body-2">{costLabel}</span>
                            </div>
                          );
                        })}

                        {/* Totals */}
                        <div className="flex justify-between items-center pt-2 font-bold text-accent">
                          <span className="font-body-body-2">Monthly Total</span>
                          <span className="font-body-body-2">
                            ${queryMonthlyTotal}/month
                          </span>
                        </div>

                        {queryOneTimeTotal && Number(queryOneTimeTotal) > 0 && (
                          <div className="flex justify-between items-center pt-2 font-bold text-tomato">
                            <span className="font-body-body-2">
                              One-Time Costs
                            </span>
                            <span className="font-body-body-2">
                              ${queryOneTimeTotal}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Payment Form */}
                  <div
                    className={`transition-all duration-500 ease-out ${fadeInDelay1}`}
                  >
                    <form
                      onSubmit={handleSubmit}
                      className="bg-white p-6 rounded-xl border border-border-1 shadow-sm"
                    >
                      <h2 className="text-xl font-bold text-variant-background mb-4 font-heading-2">
                        Complete Your Membership
                      </h2>

                      <div className="space-y-4">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-text mb-1 font-body-body-2"
                          >
                            Full Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-2 rounded-md border ${formErrors.name ? "border-tomato" : "border-border-2"} focus:outline-none focus:ring-2 focus:ring-accent/50 font-body-body-2`}
                            placeholder="Enter your full name"
                          />
                          {formErrors.name && (
                            <p className="mt-1 text-xs text-tomato font-body-body-2">
                              {formErrors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="businessName"
                            className="block text-sm font-medium text-text mb-1 font-body-body-2"
                          >
                            Business Name
                          </label>
                          <input
                            type="text"
                            id="businessName"
                            name="businessName"
                            value={formData.businessName}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-2 rounded-md border ${formErrors.businessName ? "border-tomato" : "border-border-2"} focus:outline-none focus:ring-2 focus:ring-accent/50 font-body-body-2`}
                            placeholder="Enter your business name"
                          />
                          {formErrors.businessName && (
                            <p className="mt-1 text-xs text-tomato font-body-body-2">
                              {formErrors.businessName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-text mb-1 font-body-body-2"
                          >
                            Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-2 rounded-md border ${formErrors.email ? "border-tomato" : "border-border-2"} focus:outline-none focus:ring-2 focus:ring-accent/50 font-body-body-2`}
                            placeholder="Enter your email"
                          />
                          {formErrors.email && (
                            <p className="mt-1 text-xs text-tomato font-body-body-2">
                              {formErrors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-text mb-1 font-body-body-2"
                          >
                            Phone
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-2 rounded-md border ${formErrors.phone ? "border-tomato" : "border-border-2"} focus:outline-none focus:ring-2 focus:ring-accent/50 font-body-body-2`}
                            placeholder="Enter your phone number"
                          />
                          {formErrors.phone && (
                            <p className="mt-1 text-xs text-tomato font-body-body-2">
                              {formErrors.phone}
                            </p>
                          )}
                        </div>

                        {/* Removed Payment Method Field */}
                        {/*
                        <div>
                          <label htmlFor="paymentMethod" className="block text-sm font-medium text-text mb-1">
                            Payment Method
                          </label>
                          <select
                            id="paymentMethod"
                            name="paymentMethod"
                            value={formData.paymentMethod}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 rounded-md border border-border-2 focus:outline-none focus:ring-2 focus:ring-accent/50"
                          >
                            <option value="creditCard">Credit Card</option>
                            <option value="paypal">PayPal</option>
                          </select>
                        </div>
                        */}

                        {(queryAdIgnite === "true" ||
                          queryAdBlaze === "true" ||
                          queryAdFuel === "true") && (
                            <div className="bg-main-background p-3 rounded-md">
                              <p className="text-sm text-text font-body-body-2">
                                <span className="font-medium font-body-body-2">
                                  Note:
                                </span>{" "}
                                {queryAdFuel === "true"
                                  ? `Your monthly ad spend of $${Number(queryAdSpend) || 250} × ${Number(queryCampaigns) || 1} campaign${Number(queryCampaigns) > 1 ? 's' : ''} = $${(Number(queryAdSpend) || 250) * (Number(queryCampaigns) || 1)}/month will go directly to advertising platforms. Our team will help set up your campaigns after sign-up.`
                                  : "For your advertising campaign, we'll contact you to confirm your ad spend budget after sign-up."
                                }
                              </p>
                            </div>
                          )}

                        <div className="pt-2">
                          <label className="flex items-start gap-2">
                            <input
                              type="checkbox"
                              name="agreeTerms"
                              checked={formData.agreeTerms}
                              onChange={handleInputChange}
                              className="mt-1"
                            />
                            <span className="text-sm text-text font-body-body-2">
                              I agree to the{" "}
                              <a href="#" className="text-accent hover:underline">
                                KISSTECH Club Terms & Conditions
                              </a>
                            </span>
                          </label>
                          {formErrors.agreeTerms && (
                            <p className="mt-1 text-xs text-tomato font-body-body-2">
                              {formErrors.agreeTerms}
                            </p>
                          )}
                        </div>

                        <div className="pt-4">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full px-4 py-2 rounded-md text-white font-body-body-2 font-medium transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{
                              backgroundColor: '#ee5a28',
                            }}
                            onMouseEnter={(e) => {
                              if (!isSubmitting) {
                                e.currentTarget.style.backgroundColor = '#d54e23';
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!isSubmitting) {
                                e.currentTarget.style.backgroundColor = '#ee5a28';
                              }
                            }}
                          >
                            {isSubmitting ? "Processing..." : "Complete My Membership"}
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default JoinClubCheckout;
