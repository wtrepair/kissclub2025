import type { NextPage } from "next";
import { useCallback } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

export type FooterType = {
  className?: string;
  kissTech?: string;
  footerAlignSelf?: string;
  footerWidth?: string;
  containerWidth?: string;
  allLinksAlignSelf?: string;
  allLinksPadding?: string;
  allLinksGap?: string;
  allLinksWidth?: string;
  phoneSpaceDisplay?: string;
  phoneSpaceMinWidth?: string;
  phoneSpaceDisplay1?: string;
  phoneSpaceMinWidth1?: string;
  phoneSpaceDisplay2?: string;
  phoneSpaceMinWidth2?: string;
  phoneSpaceDisplay3?: string;
  phoneSpaceMinWidth3?: string;
  phoneSpaceDisplay4?: string;
  phoneSpaceMinWidth4?: string;
  phoneSpaceDisplay5?: string;
  phoneSpaceMinWidth5?: string;
  phoneSpaceDisplay6?: string;
  phoneSpaceMinWidth6?: string;
  phoneSpaceDisplay7?: string;
  phoneSpaceMinWidth7?: string;
  phoneSpaceDisplay8?: string;
  phoneSpaceMinWidth8?: string;
  phoneSpaceDisplay9?: string;
  phoneSpaceMinWidth9?: string;
  designedByTokoTemaAlignSelf?: string;
  navigationPadding?: string;
  navigationAlignSelf?: string;
  phoneSystemsDisplay?: string;
  phoneSystemsMinWidth?: string;
  salesSupportDisplay?: string;
  salesSupportMinWidth?: string;
  webDesignHostingDisplay?: string;
  webDesignHostingMinWidth?: string;
  aiIntegratedSystemsDisplay?: string;
  aiIntegratedSystemsMinWidth?: string;
  contactUsDisplay?: string;
  contactUsMinWidth?: string;
  companyEmailDisplay?: string;
  companyEmailMinWidth?: string;
  socialMediaDisplay?: string;
  socialMediaMinWidth?: string;
  headingDisplay?: string;
  headingMinWidth?: string;
  headingDisplay1?: string;
  headingMinWidth1?: string;
  knowledgeBaseDisplay?: string;
  knowledgeBaseMinWidth?: string;
  dataPrivacyDisplay?: string;
  dataPrivacyMinWidth?: string;
  fAQDisplay?: string;
  fAQMinWidth?: string;
  phoneIconMinHeight?: string;
  phoneIconWidth?: string;
  divDisplay?: string;
  divMinWidth?: string;
  lineHeight?: string;
  linePadding?: string;
  lineDivFlex?: string;
  lineDivWidth?: string;
  copyrightPadding?: string;
};

const Footer: NextPage<FooterType> = ({
  className = "",
  kissTech = "/logo.svg",
}) => {
  const router = useRouter();

  const onHomeTextClick = useCallback(() => {
    router.push("/");
  }, [router]);

  const onAboutUsTextClick = useCallback(() => {
    router.push("/about-us");
  }, [router]);

  const onProductsTextClick = useCallback(() => {
    router.push("/services");
  }, [router]);

  const onFAQTextClick = useCallback(() => {
    router.push("/faq");
  }, [router]);

  const onSupportkisstechcaTextClick = useCallback(() => {
    router.push("/contact-us");
  }, [router]);

  return (
    <footer
      className={`self-stretch bg-variant-background flex flex-row flex-wrap items-start justify-center py-16 px-8 box-border max-w-full text-left text-lg text-white font-heading-2 mq450:py-[32px] mq450:box-border ${className}`}
    >
      <div className="flex flex-col items-start justify-center gap-16 max-w-full w-full">
        <div className="self-stretch flex flex-row flex-wrap items-start justify-between py-0 box-border max-w-full gap-12">
          <div className="w-[215px] flex flex-col items-start justify-start gap-8 mq750:items-center">
            <Image
              className="w-[203.9px] h-[34px] relative drop-shadow-[0_1px_1px_rgba(255,255,255,0.5)]"
              loading="lazy"
              alt="Kisstech Logo"
              src={kissTech}
              width={204}
              height={34}
            />
            <div className="self-stretch flex flex-col items-start justify-start gap-5">
              <div className="self-stretch relative tracking-[-0.03em] leading-[29px]">
                Your Digital Partner
              </div>
              <div className="self-stretch relative text-base tracking-[-0.03em] leading-[160%] font-medium text-gray-1">
                Simplifying Digital Success. Operate. Innovate. Thrive.
              </div>
              <div className="flex flex-row items-center justify-start gap-3.5 text-mid text-border-2">
                <Image
                  className="h-[14.9px] w-[14.9px] relative"
                  loading="lazy"
                  alt="Phone Icon"
                  src="/phone.svg"
                  width={15}
                  height={15}
                />
                <div className="relative tracking-[-0.03em] leading-[100%] font-medium whitespace-nowrap">
                  1-855-477-8328
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row flex-wrap items-start justify-center max-w-full text-mid gap-16">
            <div className="flex flex-col items-start justify-start gap-8">
              <div className="relative tracking-[-0.03em] leading-[100%] font-medium">
                Company
              </div>
              <div className="flex flex-col items-start justify-start gap-4 text-base text-gray-1">
                <div
                  className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={onHomeTextClick}
                >
                  Home
                </div>
                <div
                  className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={onAboutUsTextClick}
                >
                  About Us
                </div>
                <div
                  className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={onFAQTextClick}
                >
                  FAQ
                </div>
              </div>
            </div>
            <div className="w-[162px] flex flex-col items-start justify-start gap-[29px]">
              <div
                className="self-stretch relative tracking-[-0.03em] leading-[100%] font-medium cursor-pointer"
                onClick={onProductsTextClick}
              >
                Services
              </div>
              <div className="flex flex-col items-start justify-start gap-4 text-base text-gray-1">
                <div
                  className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={onProductsTextClick}
                >
                  Phone Systems
                </div>
                <div
                  className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={onProductsTextClick}
                >{`Web Design & Hosting`}</div>
                <div
                  className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={onProductsTextClick}
                >
                  AI Integrated Systems
                </div>
                <div
                  className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={onProductsTextClick}
                >
                  Sales Support
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-start gap-4 text-base text-gray-1">
              <div
                className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                onClick={onProductsTextClick}
              >
                Company Email
              </div>
              <div
                className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                onClick={onProductsTextClick}
              >
                Social Media
              </div>
              <div
                className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                onClick={onProductsTextClick}
              >
                Phone Transcription
              </div>
              <div
                className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                onClick={onProductsTextClick}
              >
                Google Ads Support
              </div>
              <div
                className="relative tracking-[-0.03em] leading-[26px] font-medium cursor-pointer hover:text-blue-400 transition-colors"
                onClick={onProductsTextClick}
              >{`Marketing Strategies `}</div>
            </div>
            <div className="flex flex-col items-start justify-start gap-8">
              <div className="relative tracking-[-0.03em] leading-[100%] font-medium">{`Contact `}</div>
              <div className="flex flex-col items-start justify-start gap-4 text-base text-gray-1">
                <div className="flex flex-row items-center justify-start gap-3.5">
                  <Image
                    className="h-[18px] w-[18px] relative overflow-hidden shrink-0"
                    loading="lazy"
                    alt="Email Icon"
                    src="/send.svg"
                    width={18}
                    height={18}
                  />
                  <div
                    className="relative tracking-[-0.03em] leading-[26px] font-medium whitespace-nowrap cursor-pointer hover:text-blue-400 transition-colors"
                    onClick={onSupportkisstechcaTextClick}
                  >
                    support@kisstech.ca
                  </div>
                </div>
                <div
                  className="flex flex-row items-center justify-start gap-3.5 cursor-pointer text-mid text-border-2 hover:text-blue-400 transition-colors"
                  onClick={onSupportkisstechcaTextClick}
                >
                  <Image
                    className="h-[18px] w-[18px] relative overflow-hidden shrink-0"
                    alt="Phone Icon"
                    src="/phone-1.svg"
                    width={18}
                    height={18}
                  />
                  <div className="relative tracking-[-0.03em] leading-[100%] font-medium whitespace-nowrap">
                    1-855-477-8328
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="self-stretch h-0 flex flex-row flex-wrap items-center justify-center pt-0 px-[18px] pb-0 box-border max-w-full">
          <div className="h-px flex-1 relative border-border-1 border-t-[1px] border-solid box-border max-w-full" />
        </div>
        <div className="self-stretch flex flex-row flex-wrap items-center justify-between py-0 px-5 text-base text-gray-1 mq750:justify-center">
          <div className="relative tracking-[-0.03em] leading-[26px] font-medium">
            Copyright © {new Date().getFullYear()} Kisstech
          </div>
          <div className="flex gap-4 mq750:mt-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-1 hover:text-blue-400 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-1 hover:text-blue-400 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-1 hover:text-blue-400 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
