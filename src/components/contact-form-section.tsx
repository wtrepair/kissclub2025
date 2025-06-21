import type { NextPage } from "next";
import { useMemo, type CSSProperties, useState } from "react";
// import FormField from "./form-field"; // Removed unused import
import Button from "./button";
// import { handleFormSubmit } from "./handleContactForm"; // Removed old handler import
import Image from "next/image";

export type ContactFormSectionType = {
  className?: string;
  /** Style props */
  yourMessageHeight?: CSSProperties["height"];
  yourMessagePadding?: CSSProperties["padding"];
  fieldPadding?: CSSProperties["padding"];
  fieldHeight?: CSSProperties["height"];
  getAQuoteMinWidth?: CSSProperties["minWidth"];
  propMargin?: CSSProperties["margin"];
  propHeight?: CSSProperties["height"];
  propPadding?: CSSProperties["padding"];
  propPadding1?: CSSProperties["padding"];
  propHeight1?: CSSProperties["height"];
  propMinWidth?: CSSProperties["minWidth"];
  propMargin1?: CSSProperties["margin"];
  contactFormSectionWidth?: CSSProperties["width"];
  contactFormSectionAlignSelf?: CSSProperties["alignSelf"];
  contactFormSectionGap?: CSSProperties["gap"];
  contactInfoAlignSelf?: CSSProperties["alignSelf"];
  contactInfoPadding?: CSSProperties["padding"];
  contactInfoMinWidth?: CSSProperties["minWidth"];
  readyToTakeMargin?: CSSProperties["margin"];
  readyToTakeFontWeight?: CSSProperties["fontWeight"];
  contactUsMargin?: CSSProperties["margin"];
  contactUsFontWeight?: CSSProperties["fontWeight"];
  headerMargin?: CSSProperties["margin"];
  headerFontWeight?: CSSProperties["fontWeight"];
  lineDivWidth?: CSSProperties["width"];
  lineDivAlignSelf?: CSSProperties["alignSelf"];
  iconBoxWidth?: CSSProperties["width"];
  iconBox1Width?: CSSProperties["width"];
  iconBox1AlignSelf?: CSSProperties["alignSelf"];
  iconBox2Width?: CSSProperties["width"];
  iconBox2AlignSelf?: CSSProperties["alignSelf"];
  contactFormWidth?: CSSProperties["width"];
  contactFormFlex?: CSSProperties["flex"];
  contactFormMinWidth?: CSSProperties["minWidth"];
};

const ContactFormSection: NextPage<ContactFormSectionType> = ({
  className = "",
  yourMessageHeight,
  yourMessagePadding,
  fieldPadding,
  fieldHeight,
  getAQuoteMinWidth,
  propMargin,
  propHeight,
  propPadding,
  propPadding1,
  propHeight1,
  propMinWidth,
  propMargin1,
  contactFormSectionWidth,
  contactFormSectionAlignSelf,
  contactFormSectionGap,
  contactInfoAlignSelf,
  contactInfoPadding,
  contactInfoMinWidth,
  readyToTakeMargin,
  readyToTakeFontWeight,
  contactUsMargin,
  contactUsFontWeight,
  headerMargin,
  headerFontWeight,
  lineDivWidth,
  lineDivAlignSelf,
  iconBoxWidth,
  iconBox1Width,
  iconBox1AlignSelf,
  iconBox2Width,
  iconBox2AlignSelf,
  contactFormWidth,
  contactFormFlex,
  contactFormMinWidth,
}) => {
  const iconBox11Style: CSSProperties = useMemo(() => {
    return {
      height: yourMessageHeight,
      padding: yourMessagePadding,
      width: iconBox1Width,
      alignSelf: iconBox1AlignSelf,
    };
  }, [yourMessageHeight, yourMessagePadding, iconBox1Width, iconBox1AlignSelf]);

  const iconStyle: CSSProperties = useMemo(() => {
    return {
      padding: fieldPadding,
      height: fieldHeight,
    };
  }, [fieldPadding, fieldHeight]);

  const title3Style: CSSProperties = useMemo(() => {
    return {
      minWidth: getAQuoteMinWidth,
    };
  }, [getAQuoteMinWidth]);

  const phoneNumberStyle: CSSProperties = useMemo(() => {
    return {
      margin: propMargin,
    };
  }, [propMargin]);

  const iconBox2Style: CSSProperties = useMemo(() => {
    return {
      height: propHeight,
      padding: propPadding,
      width: iconBox2Width,
      alignSelf: iconBox2AlignSelf,
    };
  }, [propHeight, propPadding, iconBox2Width, iconBox2AlignSelf]);

  const icon1Style: CSSProperties = useMemo(() => {
    return {
      padding: propPadding1,
      height: propHeight1,
    };
  }, [propPadding1, propHeight1]);

  const title4Style: CSSProperties = useMemo(() => {
    return {
      minWidth: propMinWidth,
    };
  }, [propMinWidth]);

  const emailAddressStyle: CSSProperties = useMemo(() => {
    return {
      margin: propMargin1,
    };
  }, [propMargin1]);

  const contactFormSectionStyle: CSSProperties = useMemo(() => {
    return {
      width: contactFormSectionWidth,
      alignSelf: contactFormSectionAlignSelf,
      gap: contactFormSectionGap,
    };
  }, [
    contactFormSectionWidth,
    contactFormSectionAlignSelf,
    contactFormSectionGap,
  ]);

  const contactInfoStyle: CSSProperties = useMemo(() => {
    return {
      alignSelf: contactInfoAlignSelf,
      padding: contactInfoPadding,
      minWidth: contactInfoMinWidth,
    };
  }, [contactInfoAlignSelf, contactInfoPadding, contactInfoMinWidth]);

  const readyToTakeStyle: CSSProperties = useMemo(() => {
    return {
      margin: readyToTakeMargin,
      fontWeight: readyToTakeFontWeight,
    };
  }, [readyToTakeMargin, readyToTakeFontWeight]);

  const contactUsStyle: CSSProperties = useMemo(() => {
    return {
      margin: contactUsMargin,
      fontWeight: contactUsFontWeight,
    };
  }, [contactUsMargin, contactUsFontWeight]);

  const header1Style: CSSProperties = useMemo(() => {
    return {
      margin: headerMargin,
      fontWeight: headerFontWeight,
    };
  }, [headerMargin, headerFontWeight]);

  const lineDiv2Style: CSSProperties = useMemo(() => {
    return {
      width: lineDivWidth,
      alignSelf: lineDivAlignSelf,
    };
  }, [lineDivWidth, lineDivAlignSelf]);

  const iconBoxStyle: CSSProperties = useMemo(() => {
    return {
      width: iconBoxWidth,
    };
  }, [iconBoxWidth]);

  const contactFormStyle: CSSProperties = useMemo(() => {
    return {
      width: contactFormWidth,
      flex: contactFormFlex,
      minWidth: contactFormMinWidth,
    };
  }, [contactFormWidth, contactFormFlex, contactFormMinWidth]);

  // State for form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // State for submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    if (name === "name") setName(value);
    if (name === "email") setEmail(value);
    if (name === "message") setMessage(value);
    // Clear errors on input change
    setFormError(null);
    setIsSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);
    setIsSuccess(false);

    const payload = {
      name,
      email,
      message,
      source: "contact-form", // Identify the source
    };

    try {
      const response = await fetch("https://join.kisstech.ca/", {
        // Target endpoint
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let errorMsg = `API Error (${response.status})`;
        try {
          const errorResult = await response.json();
          errorMsg = errorResult.error || errorMsg;
        } catch {
          // Ignore if response body is not JSON
        }
        throw new Error(errorMsg);
      }

      const result = await response.json();
      if (!result.success) {
        throw new Error(
          result.error || "API reported an issue with the submission.",
        );
      }

      // Success!
      setIsSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.";
      setFormError(message);
      console.error("Contact form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className={`self-stretch bg-white overflow-hidden flex flex-row items-start justify-start py-[60px] px-[141px] box-border gap-[158px] max-w-full text-left text-mid text-secondary font-heading-2 lg:flex-wrap lg:pl-[70px] lg:pr-[70px] lg:box-border mq750:py-[39px] mq750:px-[35px] mq750:box-border ${className}`}
      style={contactFormSectionStyle}
    >
      <div
        className="w-[480px] flex flex-col items-center justify-center py-[18px] px-0 box-border gap-[50px] min-w-[480px] max-w-full lg:flex-1 mq1050:min-w-full"
        style={contactInfoStyle}
      >
        <div className="self-stretch flex flex-col items-start justify-start gap-3.5">
          <div className="relative tracking-[0.15em] leading-[120%] uppercase font-medium whitespace-nowrap">
            Get Started
          </div>
          <div className="self-stretch flex flex-col items-start justify-start gap-[30px] text-29xl text-primary">
            <h1
              className="m-0 self-stretch relative text-inherit leading-[120%] font-bold font-inherit mq1050:text-19xl mq1050:leading-[46px] mq450:text-9xl mq450:leading-[35px]"
              style={readyToTakeStyle}
            >
              Ready to take your business to the next level?
            </h1>
            <h1
              className="m-0 self-stretch relative text-inherit leading-[58px] font-bold font-inherit mq1050:text-19xl mq1050:leading-[46px] mq450:text-10xl mq450:leading-[35px]"
              style={contactUsStyle}
            >{`Contact Us `}</h1>
          </div>
        </div>
        <div className="self-stretch flex flex-col items-start justify-start gap-5 max-w-full text-5xl text-primary">
          <h3
            className="m-0 relative text-inherit leading-[120%] font-bold font-inherit mq450:text-lgi mq450:leading-[23px]"
            style={header1Style}
          >
            Contact Info
          </h3>
          <div
            className="self-stretch h-px relative border-border-1 border-t-[1px] border-solid box-border"
            style={lineDiv2Style}
          />
          <div
            className="w-[336px] flex flex-col items-start justify-start gap-5 max-w-full text-xl"
            style={iconBoxStyle}
          >
            <div
              className="self-stretch overflow-hidden flex flex-row items-center justify-start gap-5 mq450:flex-wrap"
              style={iconBox11Style}
            >
              <div
                className="rounded-8xs bg-variant-background overflow-hidden flex flex-row items-center justify-center p-6"
                style={iconStyle}
              >
                <Image
                  className="h-6 w-6 relative overflow-hidden shrink-0"
                  loading="lazy"
                  alt="Phone icon"
                  src="/phone1.svg"
                  width={24}
                  height={24}
                />
              </div>
              <div
                className="flex-1 flex flex-col items-start justify-start gap-1.5 min-w-[159px]"
                style={title3Style}
              >
                <div
                  className="self-stretch relative leading-[120%] font-medium mq450:text-base mq450:leading-[19px]"
                  style={phoneNumberStyle}
                >
                  Phone Number
                </div>
                <div className="self-stretch relative text-base tracking-[-0.03em] leading-[26px] font-medium text-text">
                  1-855-477-8328
                </div>
              </div>
            </div>
            <div
              className="self-stretch overflow-hidden flex flex-row items-center justify-start gap-5 mq450:flex-wrap"
              style={iconBox2Style}
            >
              <div
                className="rounded-8xs bg-variant-background overflow-hidden flex flex-row items-center justify-center p-6"
                style={icon1Style}
              >
                <Image
                  className="h-6 w-6 relative overflow-hidden shrink-0"
                  loading="lazy"
                  alt="Mail icon"
                  src="/mail.svg"
                  width={24}
                  height={24}
                />
              </div>
              <div
                className="flex-1 flex flex-col items-start justify-start gap-1.5 min-w-[159px]"
                style={title4Style}
              >
                <div
                  className="self-stretch relative leading-[120%] font-medium mq450:text-base mq450:leading-[19px]"
                  style={emailAddressStyle}
                >
                  Email Address
                </div>
                <div className="self-stretch relative text-base tracking-[-0.03em] leading-[26px] font-medium text-text whitespace-nowrap">
                  info@kisstech.ca
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex-1 rounded-xl bg-main-background overflow-hidden flex flex-col items-start justify-start py-[54px] px-16 box-border gap-9 min-w-[338px] max-w-full text-xl text-primary mq750:py-[35px] mq750:px-8 mq750:box-border mq750:min-w-full"
        style={contactFormStyle}
      >
        <div className="self-stretch flex flex-col items-start justify-start gap-5">
          <div className="self-stretch flex flex-col items-start justify-start gap-3.5">
            <label
              htmlFor="name"
              className="self-stretch relative leading-[120%] font-medium mq450:text-base mq450:leading-[19px]"
            >
              Your Name
            </label>
            <input
              className="border-border-1 border-[1px] border-solid bg-white h-auto w-full [outline:none] rounded-mini box-border overflow-hidden shrink-0 flex flex-row items-start justify-start py-3.5 px-[30px] font-heading-2 font-medium text-sm text-gray-1"
              placeholder="Enter Your Name"
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="self-stretch flex flex-col items-start justify-start gap-3.5">
            <label
              htmlFor="email"
              className="self-stretch relative leading-[120%] font-medium mq450:text-base mq450:leading-[19px]"
            >
              Your Email
            </label>
            <input
              className="border-border-1 border-[1px] border-solid bg-white h-auto w-full [outline:none] rounded-mini box-border overflow-hidden shrink-0 flex flex-row items-start justify-start py-3.5 px-[30px] font-heading-2 font-medium text-sm text-gray-1"
              placeholder="Enter Your Email"
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="self-stretch flex flex-col items-start justify-start gap-3.5">
            <label
              htmlFor="message"
              className="self-stretch relative leading-[120%] font-medium mq450:text-base mq450:leading-[19px]"
            >
              Your Message
            </label>
            <textarea
              className="border-border-1 border-[1px] border-solid bg-white h-40 w-full [outline:none] rounded-mini box-border overflow-hidden shrink-0 flex flex-row items-start justify-start py-3.5 px-[30px] font-heading-2 font-medium text-sm text-gray-1"
              placeholder="Enter Your Message"
              rows={8}
              id="message"
              name="message"
              value={message}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        {/* Status Messages */}
        {isSuccess && (
          <div className="self-stretch p-3 bg-green-100 border border-green-300 text-green-800 rounded-md text-sm">
            Message sent successfully! We{"'"}ll be in touch soon.
          </div>
        )}
        {formError && (
          <div className="self-stretch p-3 bg-red-100 border border-red-300 text-red-800 rounded-md text-sm">
            Error: {formError}
          </div>
        )}

        <div className="self-stretch flex flex-row gap-4 mq450:flex-col">
          <button
            type="submit"
            className={`flex-1 rounded-full bg-primary hover:bg-gray-700 overflow-hidden flex flex-row items-center justify-center p-4 min-w-[120px] text-xl text-main-background transition-colors mq450:flex-none mq450:self-stretch ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
          <Button
            getAQuote="Join the Club"
            url="/join-club"
            propBackgroundColor="#ee5a28"
            propColor="#fff"
            propPadding="16px 32px"
            buttonBorder="none"
            className="flex-1 min-w-[120px] mq450:flex-none mq450:self-stretch"
          />
        </div>
      </form>
    </section>
  );
};

export default ContactFormSection;
