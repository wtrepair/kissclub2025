import type { NextPage } from "next";
import Image from "next/image";

export type RightType = {
  className?: string;
};

const Right: NextPage<RightType> = ({ className = "" }) => {
  return (
    <div
      className={`h-[794px] flex-1 overflow-hidden flex flex-row flex-wrap items-start justify-start py-[86px] px-0 box-border relative min-w-[494px] max-w-full text-left text-sm text-primary font-heading-2 mq750:min-w-full ${className}`}
    >
      <div className="h-80 w-96 absolute !m-[0] top-[86px] left-[0px] overflow-hidden shrink-0 mq750:hidden">
        <div className="absolute h-full top-[0px] right-[0px] bottom-[0px] rounded-t-3xs rounded-b-none bg-accent w-[220px]" />
        <Image
          className="absolute top-[-81.7px] left-[82.1px] w-[400px] h-[450px] object-cover z-[1]"
          alt="Business professional"
          src="/friendlyyoungafricanamericanpsychologistwith20231127051705utc-1@2x.png"
          width={400}
          height={450}
        />
      </div>
      <div className="w-[321px] !m-[0] absolute top-[86px] right-[60px] rounded-3xs bg-accent overflow-hidden shrink-0 flex flex-row items-start justify-end max-w-full">
        <Image
          className="h-[607.9px] w-[321px] relative overflow-hidden object-cover"
          loading="lazy"
          alt="Person with piggy bank"
          src="/personwithstackofcoinsandpiggybanksaving20231127045606utc-1@2x.png"
          width={321}
          height={608}
        />
      </div>

      <div className="!m-[0] absolute top-[260px] left-[155px] rounded-3xs bg-steelblue flex flex-row items-center justify-center pt-[53px] pb-[52.6px] pl-[37px] pr-[27px] h-[171px] w-[152px] mq750:hidden">
        <Image
          className="h-[65.4px] w-[87.4px] relative z-[1]"
          loading="lazy"
          alt="Number 13 icon"
          src="/13.png"
          width={87}
          height={65}
        />
      </div>
    </div>
  );
};

export default Right;
