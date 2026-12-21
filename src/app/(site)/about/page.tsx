import { AboutContact } from "@/components/about/Contact";
import { AboutHero } from "@/components/about/Hero";
import { Personality } from "@/components/about/Personality";
import { WhyWorkWithMe } from "@/components/about/WhyMe";
import { AboutMe } from "@/components/home/AboutMe";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectHub } from "@/components/project/ProjectHub";


export default function About() {
  return (
    <>
      <div className="mt-[-3%]">
        <AboutHero />
      </div>
      <div>
        <AboutContact />
      </div>
      <div>
        <AboutMe />
      </div>
 
      <div>
        <Personality />
      </div>
    </>

  );
}
