import "./globals.css";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeInObserver from "@/components/FadeInObserver";
import FloatingActions from "@/components/FloatingActions";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <TopBar />
      <Navbar />
      {children}
      <Footer />
      <FloatingActions />
      <FadeInObserver />
    </>
  );
}
