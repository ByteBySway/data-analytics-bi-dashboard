import './globals.css';

export const metadata = {
  title: 'InsightPulse BI - Enterprise Data Analytics & Business Intelligence Dashboard',
  description: 'Real-time BI data visualization platform, SQL query engine, custom chart builders, and executive KPI metrics.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
