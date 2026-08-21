import PortfolioHero from "./PortfolioHero";
import PortfolioAbout from "./PortfolioAbout";
import PortfolioExperience from "./PortfolioExperience";
import PortfolioEducation from "./PortfolioEducation";
import PortfolioProjects from "./PortfolioProjects";
import PortfolioSkills from "./PortfolioSkills";
import PortfolioContact from "./PortfolioContact";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      <PortfolioHero />
      <PortfolioAbout />
      <PortfolioExperience />
      <PortfolioEducation />
      <PortfolioProjects />
      <PortfolioSkills />
      <PortfolioContact />
    </div>
  );
}