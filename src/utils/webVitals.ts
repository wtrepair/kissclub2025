import { Metric } from 'web-vitals';

// Function to report web vitals metrics
export const reportWebVitals = (onPerfEntry?: (metric: Metric) => void) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    import('web-vitals').then((vitals) => {
      vitals.onCLS(onPerfEntry); // Cumulative Layout Shift
      vitals.onFID(onPerfEntry); // First Input Delay
      vitals.onFCP(onPerfEntry); // First Contentful Paint
      vitals.onLCP(onPerfEntry); // Largest Contentful Paint
      vitals.onTTFB(onPerfEntry); // Time to First Byte
    });
  }
};

// Example of how to use this in _app.tsx:
/*
useEffect(() => {
  // Only run in production or when specifically testing performance
  if (process.env.NODE_ENV === 'production') {
    reportWebVitals((metric) => {
      // You can send the metrics to your analytics service
      console.log(metric);
      
      // Example of sending to Google Analytics
      // window.gtag('event', name, {
      //   event_category: 'Web Vitals',
      //   event_label: id,
      //   value: Math.round(name === 'CLS' ? value * 1000 : value),
      //   non_interaction: true,
      // });
    });
  }
}, []);
*/
