import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurélia Dental Studio — Portfolio Preview",
  description:
    "A concept luxury dental clinic website — Portfolio preview demonstrating premium web design & development for service businesses.",
  keywords: [
    "web design portfolio",
    "luxury website design",
    "dental website concept",
    "web development showcase",
  ],
  openGraph: {
    title: "Aurélia Dental Studio — Portfolio Preview",
    description:
      "A concept website built to showcase premium web design & development work. Not a real business.",
    type: "website",
  },
  robots: {
    // The /admin area is blocked separately via app/admin/robots or middleware headers;
    // this keeps the public marketing pages fully indexable as before.
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
