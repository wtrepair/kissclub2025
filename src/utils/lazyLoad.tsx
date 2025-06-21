import React, { lazy, Suspense } from "react";
import LoadingSpinner from "../components/LoadingSpinner";

/**
 * Lazy loads a component with a loading fallback
 * @param importFunc - Dynamic import function for the component
 * @param fallback - Optional custom fallback component
 * @returns Lazy loaded component with suspense
 */
export function lazyLoad(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  importFunc: () => Promise<{ default: React.ComponentType<any> }>,
  fallback: React.ReactNode = <LoadingSpinner />,
) {
  const LazyComponent = lazy(importFunc);

  // eslint-disable-next-line react/display-name, @typescript-eslint/no-explicit-any
  return (props: any) => (
    <Suspense
      fallback={
        <div className="flex justify-center items-center py-8">{fallback}</div>
      }
    >
      <LazyComponent {...props} />
    </Suspense>
  );
}

/**
 * Example usage:
 *
 * // In a page or component file:
 * import { lazyLoad } from '../utils/lazyLoad';
 *
 * // Lazy load a heavy component
 * const HeavyComponent = lazyLoad(() => import('../components/HeavyComponent'));
 *
 * // Then use it like a normal component
 * <HeavyComponent prop1="value" />
 */
