import type { Metadata } from "next";
// Imported at the layout level so the loader renders styled on first
// paint — before the dynamically-imported 3D chunk (which also imports
// this file) has loaded. Next dedupes the single CSS module.
import "@/components/portfolio/portfolio.css";

export const metadata: Metadata = {
  title: "Shivam Yadav — Software Developer | PHP & Laravel Developer",
  description:
    "Personal 3D Portfolio of Shivam Yadav — Software Developer @ Rentease Limited, Mumbai, India. Specializing in PHP, Core PHP, Laravel, MySQL, RESTful APIs, Eloquent ORM, and full-stack web applications.",
  keywords: [
    "Shivam Yadav",
    "Software Developer",
    "PHP Developer",
    "Laravel Developer",
    "Rentease Limited",
    "Mumbai",
    "MySQL",
    "RESTful APIs",
    "Eloquent ORM",
    "3D portfolio",
  ],
  authors: [{ name: "Shivam Yadav" }],
  icons: {
    icon: "/images/favicon.png",
  },
  openGraph: {
    title: "Shivam Yadav — Software Developer | PHP & Laravel Developer",
    description:
      "Building Scalable • Secure • High-Performance Web Applications. Software Developer @ Rentease Limited.",
    type: "website",
    images: [{ url: "/images/preview.jpg", width: 1344, height: 756 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivam Yadav — Software Developer | PHP & Laravel Developer",
    description:
      "Building Scalable • Secure • High-Performance Web Applications.",
    images: ["/images/preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="light-theme">
        {/* React 19 hoists these <link> elements into <head>. Poppins must
            keep its public family name — the canvas textures (book page,
            cover, project posters) draw text with literal 'Poppins' strings
            and document.fonts.load(), so a hashed next/font family would
            silently break them. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        {children}
      </body>
    </html>
  );
}
