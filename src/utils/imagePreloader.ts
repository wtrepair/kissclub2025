/**
 * Utility for preloading critical images to improve perceived performance
 */

/**
 * Preloads an array of image URLs
 * @param imageUrls Array of image URLs to preload
 * @returns Promise that resolves when all images are loaded
 */
export const preloadImages = (imageUrls: string[]): Promise<void[]> => {
  const imagePromises = imageUrls.map(url => {
    return new Promise<void>(resolve => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => {
        console.warn(`Failed to preload image: ${url}`);
        resolve(); // Resolve anyway to not block other images
      };
      img.src = url;
    });
  });

  return Promise.all(imagePromises);
};

/**
 * Critical images that should be preloaded on initial page load
 * Add your most important above-the-fold images here
 */
export const criticalImages = [
  '/group-1.svg',
  '/group.svg',
  '/kisstech.svg',
  '/star.png',
  '/phone.svg',
  '/phone-icon.svg'
];

/**
 * Example usage in _app.tsx:
 * 
 * useEffect(() => {
 *   // Preload critical images after the page has loaded
 *   if (typeof window !== 'undefined') {
 *     window.addEventListener('load', () => {
 *       preloadImages(criticalImages).then(() => {
 *         console.log('Critical images preloaded');
 *       });
 *     });
 *   }
 * }, []);
 */
