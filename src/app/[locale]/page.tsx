import { Suspense } from "react";
import { Hero } from "@/components/home/hero";
import { GoalPaths } from "@/components/home/goal-paths";
import { Mission } from "@/components/home/mission";
import { Process } from "@/components/home/process";
import { Audiences } from "@/components/home/audiences";
import { VaSpotlight } from "@/components/home/va-spotlight";
import { SolutionsTeaser } from "@/components/home/solutions-teaser";
import { CrewIntro } from "@/components/home/crew-intro";
import { ApplyOnline } from "@/components/home/apply-online";
import { Partners } from "@/components/home/partners";
import { HomeFaq } from "@/components/home/home-faq";
import { Contact } from "@/components/home/contact";
import { OrganizationJsonLd } from "@/components/site/organization-jsonld";

// Order follows the SEO brief: promise and proof, quick paths and credentials,
// how it works, who we help, programs, the crew, partners, FAQ, then the final
// call to action. Section tones still alternate white and off-white.
export default function HomePage() {
  return (
    <>
      <Suspense>
        <OrganizationJsonLd />
      </Suspense>
      <Hero />
      <GoalPaths />
      <Mission />
      <Process />
      <Audiences />
      <VaSpotlight />
      <SolutionsTeaser />
      <CrewIntro />
      <ApplyOnline />
      <Partners />
      <HomeFaq />
      <Contact />
    </>
  );
}
