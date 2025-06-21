import React, { CSSProperties } from "react";
import Image from "next/image";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  quality?: number;
  objectFit?: "fill" | "contain" | "cover" | "none" | "scale-down";
  objectPosition?: string;
  style?: CSSProperties;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  quality = 75,
  objectFit = "cover",
  objectPosition = "center",
  style,
}) => {
  // Handle both absolute URLs and relative paths
  const imageSrc = src.startsWith("http") ? src : `/${src.replace(/^\//, "")}`;

  return (
    <div
      className={`relative ${className}`}
      style={{
        width: width ? `${width}px` : "100%",
        height: height ? `${height}px` : "auto",
        ...style,
      }}
    >
      <Image
        src={imageSrc}
        alt={alt}
        fill={!width || !height}
        width={width}
        height={height}
        priority={priority}
        quality={quality}
        style={{
          objectFit,
          objectPosition,
        }}
      />
    </div>
  );
};

export default OptimizedImage;
