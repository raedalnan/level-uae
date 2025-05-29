import BookingSteps from "@/components/booking-steps";
import HeroSection from "@/components/hero-section";
import PartnersSection from "@/components/partners-section";
import ServicesSection from "@/components/services-section";
import SubscribeSection from "@/components/subscribe-section";
import Testimonials from "@/components/testimonials";
import TopProjects from "@/components/top-projects";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <TopProjects />

      {/* <AviationBanner /> */}
      {/* <BookingSteps /> */}
      <Testimonials />
      <PartnersSection />
      <SubscribeSection />
    </main>
  );
}
