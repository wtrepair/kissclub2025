import type { NextPage } from "next";
import Image from "next/image";

export type IconBox2Type = {
  className?: string;
  vector?: string;
  knowledgeBase?: string;
  text?: string;

  /** Action props */
  onIconBoxContainerClick?: () => void;
};

const IconBox2: NextPage<IconBox2Type> = ({
  className = "",
  vector = "/default-vector.svg",
  knowledgeBase,
  text,
  onIconBoxContainerClick,
}) => {
  return (
    <div
      className={`w-[360px] h-[280px] rounded-3xs bg-main-background overflow-hidden shrink-0 flex flex-col items-center justify-start py-[42px] px-12 box-border gap-5 max-w-full text-center text-5xl text-primary font-heading-2 shadow-sm hover:shadow-md transition-shadow mq450:pl-5 mq450:pr-5 mq450:box-border ${className}`}
      onClick={onIconBoxContainerClick}
    >
      <div className="rounded-8xs bg-variant-background overflow-hidden flex flex-col items-center justify-center py-[23px] px-[22px] w-[70px] h-[70px]">
        <Image
          className="w-5 h-[18px] object-cover"
          alt="Icon"
          src={vector}
          width={20}
          height={18}
        />
      </div>
      <div className="self-stretch flex flex-col items-center justify-start gap-4">
        <h3 className="m-0 self-stretch relative text-inherit leading-[29px] font-bold font-inherit mq450:text-lgi mq450:leading-[23px]">
          {knowledgeBase}
        </h3>
        <div className="self-stretch relative text-base tracking-[-0.03em] leading-[160%] font-medium text-text overflow-hidden">
          {text}
        </div>
      </div>
    </div>
  );
};

export default IconBox2;
