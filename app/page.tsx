import { FinalCta } from "./components/final-cta";
import { Hero } from "./components/hero";
import { LogoWall } from "./components/logo-wall";
import { HowItWorks } from "./components/how-it-works";
import { MeetTheOwner } from "./components/meet-the-owner";
import { MissionStatement } from "./components/mission-statement";
import { Reviews } from "./components/reviews";
import { ServiceArea } from "./components/service-area";
import { ServicesBreakdown } from "./components/services-breakdown";
import { SiteFooter } from "./components/site-footer";
import { SiteNav } from "./components/site-nav";
import { WorkGallery } from "./components/work-gallery";
import { getGoogleRating } from "./google-rating";

export default async function Home() {
  const google = await getGoogleRating();

  return (
    <>
      <SiteNav intro />
      <main className="flex flex-1 flex-col">
        <Hero google={google} />
        <MeetTheOwner google={google} />
        <LogoWall className="mt-16 sm:mt-20" />
        <ServicesBreakdown />
        <HowItWorks />
        <WorkGallery />
        <Reviews />
        <MissionStatement />
        <ServiceArea />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
