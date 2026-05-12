import { HeroSection } from "@/components/ui/hero-section";
import { getHomePage } from "@/lib/strapi";

export default async function Home() {
  const strapiData = await getHomePage();

  const { title, description } = strapiData;
  const [heroSectionData] = strapiData?.sections || [];

  console.log("Strapi Data:", strapiData);

  return (
    <main className="container mx-auto py-6">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-3 text-2xl">{description}</p>
      <HeroSection data={{ ...heroSectionData }} />
    </main>
  );
}
