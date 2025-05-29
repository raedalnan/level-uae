import BimStrategy from "@/components/BimStrategy";
import HeroSection from "@/components/bim-hero-section";
import BimDelivery from "@/components/BimDelivery";
import BimExpertise from "@/components/BimExpertise";
import BimServicesList from "@/components/BimServicesList";
import BimWorkflow from "@/components/BimWorkflow";
import BimIntro from "@/components/BimIntro";
import BimStep from "@/components/BimStep"
import BimStepTwo from "@/components/BimStepTwo"
import BimStepThree from "@/components/BimStepThree"
import BimStepFour from "@/components/BimStepFour"
import BimStepFive from "@/components/BimStepFive"
import BimStepSix from "@/components/BimStepSix"
import BimReferenceBlocks from "@/components/BimReferenceBlocks"
import AssetManagement from "@/components/AssetManagement"
import BimBenefits from "@/components/BimBenefits"



export default function Home() {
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
