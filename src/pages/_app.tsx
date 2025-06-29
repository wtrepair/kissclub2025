import { Fragment, useEffect, useState } from "react";
import Head from "next/head";
import type { AppProps /*, NextWebVitalsMetric */ } from "next/app";
import { useRouter } from "next/router";
import LoadingSpinner from "../components/LoadingSpinner";
import { preloadImages, criticalImages } from "../utils/imagePreloader";
import { reportWebVitals } from "../utils/webVitals";
import type { Metric } from "web-vitals";
import "../styles/globals.css";

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Add loading state handlers for route changes
    const handleStart = () => setLoading(true);
    const handleComplete = () => setLoading(false);

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleComplete);
    router.events.on("routeChangeError", handleComplete);

    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleComplete);
      router.events.off("routeChangeError", handleComplete);
    };
  }, [router]);

  useEffect(() => {
    // Preload critical images after the page has loaded
    if (typeof window !== "undefined") {
      if (document.readyState === "complete") {
        preloadImages(criticalImages).then(() => {
          console.log("Critical images preloaded");
        });
      } else {
        window.addEventListener("load", () => {
          preloadImages(criticalImages).then(() => {
            console.log("Critical images preloaded");
          });
        });
      }
    }

    // Report web vitals for performance monitoring
    if (process.env.NODE_ENV === "production") {
      reportWebVitals((metric: Metric) => {
        // You can send the metrics to your analytics service
        console.log(metric);
      });
    }
  }, []);

  return (
    <Fragment>
      <Head>
        <title>Kisstech</title>
        <link rel="icon" type="image/png" href="/group.svg" />
        <meta
          name="description"
          content="Kisstech - Innovative technology solutions for businesses"
        />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width"
        />
        <meta name="theme-color" content="#3aa9e9" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </Head>

      {loading ? (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
          <LoadingSpinner size="large" />
        </div>
      ) : null}

      <Component {...pageProps} />
    </Fragment>
  );
}

export default MyApp;
