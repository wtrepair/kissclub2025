// Typography utility functions for responsive text sizing

/**
 * Calculates a fluid font size based on viewport width
 * @param minSize - Minimum font size in pixels
 * @param maxSize - Maximum font size in pixels
 * @param minWidth - Minimum viewport width in pixels
 * @param maxWidth - Maximum viewport width in pixels
 * @returns CSS calc() function as a string
 */
export const fluidFontSize = (
  minSize: number,
  maxSize: number,
  minWidth = 320,
  maxWidth = 1200
): string => {
  // Calculate the slope
  const slope = (maxSize - minSize) / (maxWidth - minWidth);
  // Calculate the y-intercept
  const yAxisIntersection = -minWidth * slope + minSize;
  
  // Return the CSS calc function
  return `clamp(${minSize}px, ${yAxisIntersection.toFixed(4)}px + ${(slope * 100).toFixed(4)}vw, ${maxSize}px)`;
};

/**
 * Common text sizes with responsive scaling
 */
export const textSizes = {
  xs: fluidFontSize(12, 14),
  sm: fluidFontSize(14, 16),
  base: fluidFontSize(16, 18),
  lg: fluidFontSize(18, 20),
  xl: fluidFontSize(20, 24),
  '2xl': fluidFontSize(24, 28),
  '3xl': fluidFontSize(28, 32),
  '4xl': fluidFontSize(32, 36),
  '5xl': fluidFontSize(36, 48),
  '6xl': fluidFontSize(48, 64),
};

/**
 * Heading styles with responsive scaling
 */
export const headings = {
  h1: {
    fontSize: textSizes['5xl'],
    lineHeight: 1.2,
    fontWeight: 700,
  },
  h2: {
    fontSize: textSizes['4xl'],
    lineHeight: 1.25,
    fontWeight: 700,
  },
  h3: {
    fontSize: textSizes['3xl'],
    lineHeight: 1.3,
    fontWeight: 600,
  },
  h4: {
    fontSize: textSizes['2xl'],
    lineHeight: 1.35,
    fontWeight: 600,
  },
  h5: {
    fontSize: textSizes.xl,
    lineHeight: 1.4,
    fontWeight: 600,
  },
  h6: {
    fontSize: textSizes.lg,
    lineHeight: 1.5,
    fontWeight: 600,
  },
};
