import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "墨 AI - Your Intelligent Command Center",
  description: "An elegant, traditional Chinese ink-wash styled dashboard and AI command center.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col relative overflow-x-hidden">
        {/* Parchment/Aged paper visual texture overlay */}
        <div className="paper-overlay" />
        
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

