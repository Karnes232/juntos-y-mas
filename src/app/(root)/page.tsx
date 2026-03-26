import HeroSection from "@/components/HomePage/HeroSection";
import FeaturedEpisode from "@/components/HomePage/FeaturedEpisode";
import LatestEpisodes from "@/components/HomePage/LatestEpisodes";
import AboutPreview from "@/components/HomePage/AboutPreview";
import ClipsSection from "@/components/HomePage/ClipsSection";
import BlogPreview from "@/components/HomePage/BlogPreview";
import GuestSection from "@/components/HomePage/GuestSection";
import SponsorPreview from "@/components/HomePage/SponsorPreview";
import NewsletterCTA from "@/components/HomePage/NewsletterCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedEpisode />
      <LatestEpisodes />
      <AboutPreview />
      <ClipsSection />
      <BlogPreview />
      <GuestSection />
      <SponsorPreview />
      <NewsletterCTA />
    </>
  );
}
