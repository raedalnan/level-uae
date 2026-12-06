import ContactMap from "@/features/contact/contact-map"
import ContactInfoGrid from "@/features/contact/contact-info-grid"
import ContactSection from "@/features/contact/contact-section"


export default function ContactPage() {
  return (
    <main>
        <ContactMap />
        <ContactInfoGrid />
        <ContactSection />
    </main>
  );
}
