import BimStrategy from "@/features/bim/bim-strategy";
import HeroSection from "@/features/bim/bim-hero-section";
import BimDelivery from "@/features/bim/bim-delivery";
import BimExpertise from "@/features/bim/bim-expertise";
import BimServicesList from "@/features/bim/bim-services-list";
import BimWorkflow from "@/features/bim/bim-workflow";
import BimIntro from "@/features/bim/bim-intro";
import BimStep from "@/features/bim/bim-step"
import BimStepTwo from "@/features/bim/bim-step-two"
import BimStepThree from "@/features/bim/bim-step-three"
import BimStepFour from "@/features/bim/bim-step-four"
import BimStepFive from "@/features/bim/bim-step-five"
import BimStepSix from "@/features/bim/bim-step-six"
import BimReferenceBlocks from "@/features/bim/bim-reference-blocks"
import AssetManagement from "@/features/bim/asset-management"
import BimBenefits from "@/features/bim/bim-benefits"



export default function BimPage() {
  return (
    <main>
      <HeroSection />
      <BimStrategy />
      <BimDelivery />
      <BimExpertise />
      <BimServicesList />
      <BimWorkflow />
      <BimIntro />
      <BimStep />
      <BimStepTwo />
      <BimStepThree />
      <BimStepFour />
      <BimStepFive />
      <BimStepSix />
      <BimReferenceBlocks />
      <AssetManagement />
      <BimBenefits />
    </main>
  );
}
