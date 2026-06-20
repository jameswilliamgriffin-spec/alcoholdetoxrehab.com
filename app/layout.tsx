import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alcoholdetoxrehab.com"),
  title: "Alcohol Rehab Detox UK | The Wellbourne Clinic",
  description:
    "Clear guidance on alcohol rehab, detox and withdrawal treatment in the UK. Understand your options and take a first step with The Wellbourne Clinic.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Alcohol Rehab Detox UK | The Wellbourne Clinic",
    description:
      "Guidance on alcohol rehab, detox and withdrawal treatment in the UK, linked to The Wellbourne Clinic.",
    url: "https://alcoholdetoxrehab.com",
    siteName: "Alcohol Detox Rehab",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/images/wellbourne-clinic_logo square.png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
