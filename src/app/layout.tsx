import type { Metadata } from "next";
import "./reset.css";

export const metadata: Metadata = {
  title: "St. Dominic's School CBSE - Mariashram",
  description:
    "St. Dominic's School, Mariashram, Badakabail, Bantwal — CBSE Affiliated Institution managed by the Dominican Fathers.",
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
