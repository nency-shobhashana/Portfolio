import Image from "next/image";
import HeroSection from "../../components/HeroSection"; // Corrected path for HeroSection
import AboutMe from "../../components/AboutMe";
import SkillSet from "../../components/SkillSet";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
        {/* <HeroSection /> Include Hero Section */}
      {/* Add other sections (e.g., About, Portfolio) here */}
      <AboutMe />
      <SkillSet />
    </main>
  );
}

