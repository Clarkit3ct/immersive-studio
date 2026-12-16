import type { Metadata } from "next";
import Image from "next/image";
import { ticketsHref } from "@/lib/content/site";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

// The page for one public, ticketed event. The words are Jeremy's, from the
// ticket listing. For the next event, copy this folder, change the words,
// dates and photos, and update ticketBar in lib/content/site.ts.

const path = "/events/winter-wonderland";
const photos = "/events/winter-wonderland";

const title = "Winter Wonderland in Coeur d'Alene: an Indoor Snow Day for Kids";
const description =
  "Dec 19 to 30, 1 to 5 pm, downtown Coeur d'Alene. Kids throw soft snowballs at a 50-foot interactive wall while winter worlds move across the floor and walls. $15 per child, adults free, cocoa included.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [{ url: `${photos}/snowball-street.jpg`, width: 1800, height: 1350 }],
  },
};

const facts = [
  { label: "When", value: "Dec 19 to 30, every day", detail: "1 to 5 pm. Drop in any time." },
  { label: "Where", value: "216 E Coeur d'Alene Ave", detail: "Downtown Coeur d'Alene" },
  { label: "Tickets", value: "$15 per child", detail: "Adults and kids 2 and under are free." },
];

const parts = [
  {
    title: "Jump into the game",
    body: "A 50-foot wall turns into a giant interactive playground. Kids grab soft, fluffy snowballs and join in. In the snowball fight they take aim at the kids hiding behind snow forts on a twinkle-lit street. In Penguin Slide they help the penguins sled down the icy lanes before they splash into the water. There are more holiday games besides.",
    image: { src: `${photos}/penguin-slide.jpg`, alt: "The Penguin Slide game projected across the studio wall, with penguins sledding down icy lanes" },
  },
  {
    title: "Wander through winter worlds",
    body: "While the games run, the rest of the room changes around you. Follow a candy cane trail across the floor past gingerbread houses, a glowing Christmas tree and a friendly reindeer who waves hello. Then warm up in a cozy log cabin and look out its frosted windows at a snowy village.",
    image: { src: `${photos}/candy-cane-trail.jpg`, alt: "A candy cane trail projected on the studio floor, leading to a reindeer and a glowing Christmas tree on the wall" },
  },
  {
    title: "Cocoa and photos",
    body: "Every ticket includes a cup of hot cocoa. Stop by the festive photo spot to take home a picture from the day.",
    image: { src: `${photos}/cabin-windows.jpg`, alt: "The log cabin scene: frosted windows looking out at a snowy village, projected along the studio wall" },
  },
];

const goodToKnow = [
  "Sessions are capped so there's plenty of room to play.",
  "There's no set start time. Come whenever works for your family; it runs all afternoon.",
  "Every guest needs a ticket, kids and adults alike. Adult tickets are free.",
  "Every child needs a parent or guardian with them for the whole visit.",
  "Wear comfy clothes and shoes made for moving.",
];

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Winter Wonderland",
  description,
  startDate: "2026-12-19T13:00:00-08:00",
  endDate: "2026-12-30T17:00:00-08:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [`${SITE_URL}${photos}/snowball-street.jpg`],
  url: `${SITE_URL}${path}`,
  location: {
    "@type": "Place",
    name: SITE_NAME,
    address: {
      "@type": "PostalAddress",
      streetAddress: "216 E Coeur d'Alene Ave",
      addressLocality: "Coeur d'Alene",
      addressRegion: "ID",
      postalCode: "83814",
      addressCountry: "US",
    },
  },
  organizer: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
  offers: {
    "@type": "Offer",
    name: "Child ticket",
    price: "15.00",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: ticketsHref,
  },
};

function TicketButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={ticketsHref}
      target="_blank"
      rel="noopener"
      className={`inline-block rounded-[2px] bg-onyx px-7 py-4 text-[1rem] font-medium text-off-white transition-colors hover:bg-black ${className}`}
    >
      Get tickets →
    </a>
  );
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />

      <section className="bg-off-white px-site pt-32 pb-12 md:pt-48 md:pb-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <p className="text-label text-dove">Event · Dec 19 to 30</p>
          <h1 className="text-h1 font-secondary text-onyx">
            Winter Wonderland <span className="font-bold">at Immersive Studio</span>
          </h1>
          <p className="max-w-prose text-body font-primary text-onyx/80">
            Out of school, cooped up, and climbing the walls? Let them throw snowballs at ours. We
            brought the snow day inside: our giant projection room becomes a walk-in winter
            wonderland where the walls and floor come to life. Kids throw and play while you sip
            cocoa and watch.
          </p>
          <div>
            <TicketButton />
          </div>
        </div>
      </section>

      <section className="bg-off-white px-site pb-12 md:pb-16">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-6xl overflow-hidden bg-onyx/10 md:aspect-[16/9]">
          <Image
            src={`${photos}/snowball-street.jpg`}
            alt="The snowball fight game across the studio's 50-foot wall: a snowy street of lit houses with snow forts in front"
            fill
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-off-white px-site pb-16 md:pb-24">
        <dl className="mx-auto grid w-full max-w-6xl gap-8 border-y border-beige py-8 md:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="text-label text-dove">{fact.label}</dt>
              <dd className="text-h3 font-primary text-onyx">{fact.value}</dd>
              <dd className="text-body font-primary text-onyx/70">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-off-white px-site pb-16 md:pb-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 md:gap-24">
          {parts.map((part, index) => (
            <div
              key={part.title}
              className={`flex flex-col gap-8 md:items-center md:gap-16 ${
                index % 2 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-onyx/10 md:w-1/2">
                <Image
                  src={part.image.src}
                  alt={part.image.alt}
                  fill
                  sizes="(min-width: 768px) 576px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 md:w-1/2">
                <h2 className="text-h2 font-secondary text-onyx">{part.title}</h2>
                <p className="max-w-prose text-body font-primary text-onyx/80">{part.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-off-white px-site pb-24 md:pb-32">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <h2 className="text-h2 font-secondary text-onyx">Good to know</h2>
          <ul className="flex max-w-prose flex-col gap-3 text-body font-primary text-onyx/80">
            {goodToKnow.map((item) => (
              <li key={item} className="border-l border-beige pl-4">
                {item}
              </li>
            ))}
          </ul>
          <p className="max-w-prose text-body font-primary text-onyx/80">
            Tickets are sold through TicketGoat. Pick your day, then come by any time between 1 and
            5 pm.
          </p>
          <div>
            <TicketButton />
          </div>
        </div>
      </section>
    </>
  );
}
