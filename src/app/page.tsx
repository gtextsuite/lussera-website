import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Featured from "@/components/Featured";
import Dimension from "@/components/Dimension";
import Addresses from "@/components/Addresses";
import WhyDubai from "@/components/WhyDubai";
import Marquee from "@/components/Marquee";
import PrivateViewing from "@/components/PrivateViewing";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Featured />
      <Dimension />
      <Addresses />
      <WhyDubai />
      <Marquee />
      <PrivateViewing />
      <Footer showCredit={false} />
    </>
  );
}
