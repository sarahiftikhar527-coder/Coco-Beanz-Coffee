import Hero from "../components/Hero/Hero";
import ExploreMenu from "../components/Home/ExploreMenu";
import BestSelling from "../components/Home/BestSelling";
import AppDownloadBanner from "../components/Home/AppDownloadBanner";
import Testimonials from "../components/Home/Testimonials";
import TheDailyBrew from "../components/Home/TheDaliyBrew";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <ExploreMenu />
      <BestSelling />
      <AppDownloadBanner />
      <Testimonials />
      <TheDailyBrew />
    </main>
  );
}