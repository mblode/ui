import { HeroActions } from "@/components/sections/landing-client";
import { HeroScene } from "@/components/sections/hero-scene";
import { agentPrompt, hero, installCommand } from "@/lib/landing";
import { MarketingHero } from "@/components/marketing/marketing-hero";

/**
 * The landing hero: what it is, how to start, and the components at work.
 * Nothing here animates on load: it is above the fold. The scene moves when used.
 */
export default function ShowcaseHero() {
  return (
    <MarketingHero
      action={<HeroActions command={installCommand.command} prompt={agentPrompt} />}
      description={hero.description}
      id="hero"
      title={hero.title}
    >
      <HeroScene />
    </MarketingHero>
  );
}
