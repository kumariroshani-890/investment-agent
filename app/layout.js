import "./globals.css";

export const metadata = {
  title: "AI Investment Research Agent",
  description: "AI-powered investment research",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}