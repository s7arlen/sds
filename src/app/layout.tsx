import type { Metadata } from "next";
import { withBasePath } from "@/lib/assets";
import "./reset.css";

const siteUrl = "https://s7arlen.github.io/sds/";
const logoUrl = withBasePath("/logo.png");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "St. Dominic's School CBSE - Mariashram",
    template: "%s",
  },
  description:
    "St. Dominic's School, Mariashram, Badakabail, Bantwal — CBSE Affiliated Institution managed by the Dominican Fathers (Unit of Dominic's Education Trust).",
  keywords: [
    "St. Dominic's School",
    "CBSE School Bantwal",
    "Mariashram Badakabail",
    "Dominic's Education Trust",
    "CBSE Bantwal Karnataka",
  ],
  icons: {
    icon: logoUrl,
    apple: logoUrl,
  },
  openGraph: {
    type: "website",
    siteName: "St. Dominic's School CBSE - Mariashram",
    title: "St. Dominic's School CBSE - Mariashram",
    description:
      "Where Learning Shapes Futures — CBSE Affiliated Institution in Mariashram, Badakabail, Bantwal.",
    images: [
      {
        url: withBasePath("/uploads/campus/school-entrance.jpg"),
        alt: "St. Dominic's School Campus Entrance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "St. Dominic's School CBSE - Mariashram",
    description:
      "Quality CBSE education, moral values, and holistic development in Bantwal.",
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
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
