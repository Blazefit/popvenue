import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "PopVenue Naples | Short-Term Event & Pop-Up Spaces",
  description: "The marketplace for short-term event venues and pop-up spaces in Naples, FL. Find luxury homes, retail spaces, galleries, and unique venues for your next event.",
  keywords: "pop-up venue, event space, Naples FL, short-term rental, luxury venue, pop-up shop, event venue Naples",
  openGraph: {
    title: "PopVenue Naples | Short-Term Event & Pop-Up Spaces",
    description: "Find unique venues for events, pop-ups, and brand activations in Naples, FL.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-serif antialiased">
        <AuthProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-64px)]">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
