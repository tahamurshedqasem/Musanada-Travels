"use client";
import AboutCompany from "@/components/AboutCompany";
import CustomerReviews from "@/components/CustomerReviews";
import Hero from "@/components/Hero";
import ServicesSummary from "@/components/ServicesSummary";
export default function Home() {
  return (
    <main>
      <Hero />
      <div>
        <AboutCompany />
        <CustomerReviews />
        <ServicesSummary/>
        
      </div>
    </main>
  );
}
