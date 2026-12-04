import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import Expertise from "./components/Expertise";
import WhyChooseUs from "./components/WhyChooseUs";
import FeaturedProjects from "./components/FeaturedProjects";


export default function Home() {
  return (
    <main>
      <Hero />
      <Introduction />
      <Expertise />
      <WhyChooseUs />
      <FeaturedProjects />
    
    </main>
  );
}