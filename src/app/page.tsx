import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Binoculars, Compass, Heart, MapPin, Quote, Sun } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { TravelOptions } from "@/components/travel-options";
import { RouteExplorer } from "@/components/route-explorer";
import { EnquiryForm } from "@/components/enquiry-form";
import { EditorialOpening } from "@/components/editorial-opening";
import { LightUpStatement } from "@/components/light-up-statement";
import { site } from "@/data/site";
import { homeDescription, homeStructuredData, homeTitle, homeUrl, socialImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: homeUrl },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: homeUrl,
    siteName: site.name,
    locale: "en_ZA",
    type: "website",
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription, images: [socialImage] },
};

export default async function Home() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return <><Header /><main id="main-content">
    <script type="application/ld+json" nonce={nonce}>{JSON.stringify(homeStructuredData).replace(/</g, "\\u003c")}</script>
    <EditorialOpening />

    <section className="options-section section" id="travel-options" aria-labelledby="options-title">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">ONE BEAUTIFUL COUNTRY. ENDLESS POSSIBILITIES.</p>
            <h2 id="options-title">Your journey.<br className="mobile-break" /> <em>Your way.</em></h2>
          </div>
          <p>Follow your own compass. We’ll take care of the details.</p>
        </Reveal>
      </div>
      <TravelOptions />
    </section>

    <div className="promise-strip"><div className="container promise-inner"><span><Compass size={18} aria-hidden="true" />Local knowledge. Personal care.</span><span><Heart size={18} aria-hidden="true" />Thoughtfully made for families.</span><span><Sun size={19} aria-hidden="true" />Extraordinary from start to finish.</span></div></div>

    <section className="section why-section" id="why-us" aria-labelledby="why-title">
      <div className="container">
        <p className="eyebrow">Why choose us?</p>
        <h2 id="why-title">More than a holiday. <em>A little piece of forever.</em></h2>
        <LightUpStatement
          opening="With"
          emphasis="25+ years of experience,"
          closing="we know South Africa well. From the luxury stays we handpick to the care we take in planning your family’s journey, it’s experience you can feel."
        />
      </div>
    </section>

    <section className="section routes-section" id="routes" aria-labelledby="routes-title"><div className="container"><Reveal className="section-heading"><div><p className="eyebrow">FIVE ROUTES. COUNTLESS STORIES.</p><h2 id="routes-title">Where will your story <em>take you?</em></h2></div><p>From the first light over the bush to the last light on the coast. Choose a route to explore its handpicked stays.</p></Reveal><RouteExplorer /></div></section>

    <section className="story-section" id="our-story" aria-labelledby="story-title"><div className="story-art"><Image src="/images/jay-maan.webp" alt="Jay Maan, owner of SA Family Travel" fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectPosition: "50% 16%" }} /><span className="story-image-caption"><MapPin size={13} aria-hidden="true" /> ROOTED IN SOUTH AFRICA</span></div><Reveal className="story-copy"><p className="eyebrow">GOOD JOURNEYS BEGIN WITH GOOD PEOPLE</p><h2 id="story-title">A love for Africa.<br />A passion for <em>people.</em></h2><p>Meet Jay Maan, the heart behind SA Family Travel. A safari guide, open-fire chef and photographic safari pioneer with Nikon SA, Jay brings more than 25 years of experience to every journey.</p><p>From stories around the fire to getting that once-in-a-lifetime photograph, it’s the personal touches that make all the difference.</p><div className="story-quote"><Quote size={23} strokeWidth={1.2} aria-hidden="true" /><p>Beautiful places bring us together.<br />Shared moments make them unforgettable.</p></div><span className="story-attribution">OUR PHILOSOPHY</span><a href="#enquire" className="text-link">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></a></Reveal></section>

    <section className="enquiry-section section" id="enquire" aria-labelledby="enquiry-title"><div className="container enquiry-layout"><Reveal className="enquiry-intro"><p className="eyebrow">LET’S DREAM A LITTLE</p><h2 id="enquiry-title">Your next great<br />family story<br /><em>starts here.</em></h2><p>Tell us a little about your people and your plans. We’ll help turn the “one day” into a journey to remember.</p><div className="enquiry-illustration"><Binoculars size={56} strokeWidth={0.8} aria-hidden="true" /><span>BIG DREAMS.<br />THOUGHTFUL DETAILS.</span><ArrowDownRight size={36} strokeWidth={1} aria-hidden="true" /></div><a href={`tel:${site.phone[0].replace(/\s/g, "")}`} className="enquiry-phone">Prefer a conversation?<strong>{site.phone[0]}</strong></a></Reveal><EnquiryForm /></div></section>
    <div className="closing-line"><span>Leave the planning to us.</span><span>Keep the memories forever.</span><Heart size={17} strokeWidth={1.2} aria-hidden="true" /></div>
  </main><Footer /></>;
}
