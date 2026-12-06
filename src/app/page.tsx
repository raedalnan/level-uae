import HeroSection from "@/features/home/hero-section";
import PartnersSection from "@/features/home/partners-section";
import ServicesSection from "@/features/home/services-section";
import SubscribeSection from "@/features/home/subscribe-section";
import Testimonials from "@/features/home/testimonials";
import TopProjects from "@/features/home/top-projects";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <TopProjects />
      <Testimonials />
      <PartnersSection />
      <SubscribeSection />
    </main>
  );
}
