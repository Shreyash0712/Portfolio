import { getGithubStats } from "@/lib/github";
import HeroArtisticBackground from "@/components/home/HeroArtisticBackground";
import HeroClient, { type GithubStatsData } from "@/components/home/HeroClient";

export default async function Hero() {
  const token = process.env.GITHUB_TOKEN;
  let stats: GithubStatsData | null = null;

  if (token) {
    try {
      const result = await getGithubStats(token, "Shreyash0712");
      stats = result as unknown as GithubStatsData;
    } catch {
      stats = null;
    }
  }

  return (
    <section className="relative w-full overflow-hidden flex flex-col items-center">
      <HeroArtisticBackground />
      <HeroClient stats={stats} />
    </section>
  );
}
