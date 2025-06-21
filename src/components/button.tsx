import type { NextPage } from "next";
import { useRouter } from "next/router";
import { useCallback, useMemo, type CSSProperties, useState } from "react";

export type ButtonType = {
  className?: string;
  getAQuote?: string;
  url?: string; // Add this prop to receive the URL
  buttonBgColor?: string; // Add prop for specific background color

  /** Style props */
  propAlignSelf?: CSSProperties["alignSelf"];
  propPadding?: CSSProperties["padding"];
  propFlex?: CSSProperties["flex"];
  propMinWidth?: CSSProperties["minWidth"];
  propBackgroundColor?: CSSProperties["backgroundColor"];
  propMinWidth1?: CSSProperties["minWidth"];
  propColor?: CSSProperties["color"];
  buttonBorder?: CSSProperties["border"];
  getAQuoteDisplay?: CSSProperties["display"];

  /** Action props */
  onButtonClick?: () => void;
};

const Button: NextPage<ButtonType> = ({
  className = "",
  onButtonClick,
  url, // Use this prop to navigate
  propAlignSelf,
  propPadding,
  propFlex,
  propMinWidth,
  propBackgroundColor,
  getAQuote,
  propMinWidth1,
  propColor,
  buttonBorder,
  getAQuoteDisplay,
  buttonBgColor, // Destructure the new prop
}) => {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Use the provided URL in the onButtonClick callback
  const handleClick = useCallback(() => {
    if (url) {
      router.push(url);
    } else if (onButtonClick) {
      onButtonClick();
    }
  }, [url, onButtonClick, router]);

  const buttonStyle: CSSProperties = useMemo(() => {
    // Apply hover and press effects
    const hoverEffect = isHovered
      ? {
          transform: "translateY(-2px)",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        }
      : {};

    const pressEffect = isPressed
      ? {
          transform: "translateY(1px)",
          boxShadow: "none",
        }
      : {};

    return {
      alignSelf: propAlignSelf,
      padding: propPadding,
      flex: propFlex,
      minWidth: propMinWidth,
      backgroundColor: buttonBgColor || propBackgroundColor, // Use buttonBgColor if provided
      border: buttonBorder,
      transition: "all 0.2s ease-in-out",
      ...hoverEffect,
      ...pressEffect,
    };
  }, [
    propAlignSelf,
    propPadding,
    propFlex,
    propMinWidth,
    propBackgroundColor,
    buttonBorder,
    isHovered,
    isPressed,
    buttonBgColor,
  ]);

  const getAQuoteStyle: CSSProperties = useMemo(() => {
    return {
      minWidth: propMinWidth1,
      color: propColor,
      display: getAQuoteDisplay,
    };
  }, [propMinWidth1, propColor, getAQuoteDisplay]);

  return (
    <button
      className={`cursor-pointer [border:none] py-5 px-[30px] bg-primary rounded-80xl flex flex-row items-center justify-center whitespace-nowrap ${className}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      style={buttonStyle}
      aria-label={getAQuote?.toString() || "Button"}
    >
      <div
        className="relative text-mid tracking-[-0.03em] leading-[100%] font-medium font-heading-2 text-white text-left inline-block min-w-[90px]"
        style={getAQuoteStyle}
      >
        {getAQuote}
      </div>
    </button>
  );
};

export default Button;
