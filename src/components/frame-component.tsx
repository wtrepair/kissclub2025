import type { NextPage } from "next";
import Image from "next/image";

export type FrameComponentType = {
  className?: string;
};

const FrameComponent: NextPage<FrameComponentType> = ({ className = "" }) => {
  return (
    <section
      className={`self-stretch bg-main-background flex flex-col items-center justify-start pt-[135px] pb-[140px] pr-[61px] pl-[79px] box-border gap-20 max-w-full text-left text-5xl text-main-2 font-heading-2 mq800:gap-10 mq800:pl-[39px] mq800:pr-[30px] mq800:pt-[88px] mq800:pb-[91px] mq800:box-border mq450:pl-5 mq450:pr-5 mq450:box-border ${className}`}
    >
      <div className="w-[1103px] flex flex-col items-center justify-start max-w-full text-center">
        <div className="self-stretch flex flex-col items-center justify-start gap-4">
          <div className="relative tracking-[0.15em] leading-[100%] uppercase font-medium">
            Pricing Plans
          </div>
          <h1 className="m-0 h-[58px] relative text-29xl leading-[120%] font-bold font-inherit text-primary inline-block mq800:text-19xl mq800:leading-[46px] mq450:text-10xl mq450:leading-[35px]">
            Choose the Perfect Plan for Your Business
          </h1>
        </div>
        <div className="flex flex-row items-end justify-start gap-3 text-accent mb-3">
          <Image
            className="h-6 w-6 relative overflow-hidden shrink-0"
            loading="lazy"
            alt=""
            src="/phone2.svg"
            width={24}
            height={24}
          />
          <div className="relative tracking-[0.15em] leading-[120%] uppercase font-medium whitespace-nowrap">
            1-855-477-8328
          </div>
        </div>
      </div>
      <div className="w-[1103px] flex flex-row flex-wrap items-center justify-center py-0 pl-0 pr-0.5 box-border gap-x-10 gap-y-[38px] max-w-full text-17xl text-variant-background gap-[19px]">
        <div className="flex-1 overflow-hidden flex flex-col items-start justify-start gap-[45px] min-w-[335px] max-w-full">
          <div className="w-[511px] flex flex-col items-start justify-start py-0 pl-0 pr-4 box-border gap-3.5 max-w-full">
            <h2 className="m-0 self-stretch relative text-inherit tracking-[-0.02em] leading-[120%] font-bold font-inherit mq800:text-10xl mq800:leading-[35px] mq450:text-3xl mq450:leading-[26px]">
              Welcome to our Products Packages Page
            </h2>
            <h4 className="m-0 self-stretch relative text-5xl leading-[120%] text-text font-inherit mq450:text-lgi mq450:leading-[23px]">
              <p className="m-0">{`We offer a variety of services to help you establish and grow your online presence. Our pricing is designed to be flexible, with discounts available when you choose multiple services. `}</p>
              <p className="m-0">
                Join our membership club for a minimum of two years to get the
                best value and build a long-lasting partnership with us.
              </p>
              <p className="m-0">&nbsp;</p>
              <p className="m-0">&nbsp;</p>
            </h4>
          </div>
          <div className="[border:none] bg-goldenrod h-[135px] w-auto [outline:none] self-stretch flex flex-col items-start justify-start font-heading-2 font-bold text-7xl text-primary rounded">
            {`Special Offer:
Choose at least three services to qualify
 for our discounted rates!`}
          </div>
        </div>
        <div className="flex-1 rounded-61xl flex flex-col items-start justify-start min-w-[335px] max-w-full">
          <Image
            className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover"
            loading="lazy"
            alt=""
            src="/rectangle@2x.png"
            width={500}
            height={500}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default FrameComponent;
