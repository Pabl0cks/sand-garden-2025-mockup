"use client";

import { Hero } from "@/components/chapters/Hero";
import { SpeedrunEthereum } from "@/components/chapters/SpeedrunEthereum";
import { ScaffoldETH } from "@/components/chapters/ScaffoldETH";
import { CaptureTheFlag } from "@/components/chapters/CaptureTheFlag";
import { GrantsCollaboration } from "@/components/chapters/GrantsCollaboration";
import { CommunityEvents } from "@/components/chapters/CommunityEvents";
import { EcosystemContributions } from "@/components/chapters/EcosystemContributions";
import { Closing } from "@/components/chapters/Closing";

export default function Home() {
  return (
    <main className="scroll-snap-container bg-background">
      <section className="scroll-snap-section">
        <Hero />
      </section>
      <section className="scroll-snap-section">
        <SpeedrunEthereum />
      </section>
      <section className="scroll-snap-section">
        <ScaffoldETH />
      </section>
      <section className="scroll-snap-section">
        <CaptureTheFlag />
      </section>
      <section className="scroll-snap-section">
        <GrantsCollaboration />
      </section>
      <section className="scroll-snap-section">
        <CommunityEvents />
      </section>
      <section className="scroll-snap-section">
        <EcosystemContributions />
      </section>
      <section className="scroll-snap-section">
        <Closing />
      </section>
    </main>
  );
}
