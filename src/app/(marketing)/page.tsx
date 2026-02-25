import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import SolutionSection from "@/components/landing/SolutionSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import ExampleToolsSection from "@/components/landing/ExampleToolsSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import ArchitectureSection from "@/components/landing/ArchitectureSection";
import DeveloperSection from "@/components/landing/DeveloperSection";
import FAQSection from "@/components/landing/FAQSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
    return (
        <main className="flex flex-col">
            <HeroSection />
            <ProblemSection />
            <SolutionSection />
            <HowItWorksSection />
            <ExampleToolsSection />
            <FeaturesSection />
            <ArchitectureSection />
            <DeveloperSection />
            <FAQSection />
            <CTASection />
            <Footer />
        </main>
    );
}
