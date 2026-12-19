import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { profile } from "@/Data/data";

const title = "Hassnain Haider — Flutter Developer & Embedded AI";
const description =
  "Mobile apps, project demos and embedded AI experiments by Hassnain Haider, a Flutter developer based in Gilgit, Pakistan.";
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    images: [{ url: profile.portrait, alt: profile.name }],
  },
  authors: [{ name: profile.name, url: profile.github }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
