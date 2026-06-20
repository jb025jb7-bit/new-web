import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import heroImg from "@/assets/hero.jpg";
import masonryImg from "@/assets/masonry.jpg";
import perennialsImg from "@/assets/perennials.jpg";
import irrigationImg from "@/assets/irrigation.jpg";

const siteUrl = "https://sceniclandscaping.com";
const phoneDisplay = "516-800-9866";
const phoneHref = "tel:+15168009866";
const emailAddress = "jb025jb7@gmail.com";

const services = [
  {
    number: "01",
    title: "Custom Masonry",
    copy: "Patios, retaining walls, walkways, and outdoor living spaces built with durable stonework and clean detailing.",
    image: masonryImg,
    alt: "Close-up of a natural stone retaining wall with moss",
  },
  {
    number: "02",
    title: "Planting Design",
    copy: "Perennial gardens, seasonal color, privacy plantings, and lawn upgrades selected for Northern New Jersey conditions.",
    image: perennialsImg,
    alt: "Mixed perennial garden in full bloom",
  },
  {
    number: "03",
    title: "Irrigation and Care",
    copy: "Efficient watering plans and maintenance guidance that help new landscapes establish and stay healthy.",
    image: irrigationImg,
    alt: "Irrigation spray watering a green lawn at sunrise",
  },
];

const processSteps = [
  {
    title: "Walk the property",
    copy: "We review sunlight, grade, drainage, access, and how you want to use the space.",
  },
  {
    title: "Shape the plan",
    copy: "You get practical recommendations for plantings, masonry, irrigation, and phasing.",
  },
  {
    title: "Build with care",
    copy: "Our team installs the work cleanly, protects the property, and explains next-step care.",
  },
];

const trustPoints = [
  "Local Haskell, NJ team",
  "Serving Wanaque and Northern NJ",
  "Design, build, and maintenance guidance",
  "Consultation-first project planning",
];

const portfolioItems = [
  {
    image: heroImg,
    alt: "Terraced backyard landscape with pool and stone retaining walls",
    className: "md:col-span-2",
  },
  {
    image: perennialsImg,
    alt: "Perennial border planting with layered color",
    className: "",
  },
  {
    image: masonryImg,
    alt: "Hand-laid natural stone wall detail",
    className: "",
  },
  {
    image: irrigationImg,
    alt: "Irrigation system watering a maintained lawn",
    className: "md:col-span-2",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Scenic Landscaping",
  url: siteUrl,
  telephone: "+15168009866",
  email: emailAddress,
  address: {
    "@type": "PostalAddress",
    streetAddress: "7 Argyle Rd",
    addressLocality: "Haskell",
    addressRegion: "NJ",
    postalCode: "07420",
    addressCountry: "US",
  },
  areaServed: ["Haskell", "Wanaque", "Ringwood", "Pompton Lakes", "Northern New Jersey"],
  priceRange: "$$",
  description:
    "Landscape design, masonry, planting, irrigation, and property care for homeowners in Haskell, Wanaque, and Northern New Jersey.",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Scenic Landscaping | Landscape Design in Haskell, NJ" },
      {
        name: "description",
        content:
          "Scenic Landscaping designs and builds patios, gardens, masonry, irrigation, and outdoor living spaces for Haskell, Wanaque, and Northern New Jersey homeowners.",
      },
      { property: "og:title", content: "Scenic Landscaping | Landscape Design in Haskell, NJ" },
      {
        property: "og:description",
        content:
          "Modern landscape design, masonry, planting, and irrigation for homeowners across Haskell, Wanaque, and Northern New Jersey.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
  }),
  component: Index,
});

function handleConsultationSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const projectType = String(formData.get("projectType") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const subject = encodeURIComponent(`Scenic Landscaping consultation request from ${name}`);
  const body = encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Project type: ${projectType || "Not selected"}`,
      "",
      "Project details:",
      message,
    ].join("\n"),
  );

  window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
}

function Index() {
  return (
    <div className="min-h-screen bg-sand text-forest font-sans selection:bg-moss/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <nav className="sticky top-0 z-30 border-b border-forest/10 bg-sand/95 px-5 py-4 backdrop-blur md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="#" className="font-serif text-2xl font-semibold tracking-tight text-forest">
            Scenic Landscaping
          </a>
          <div className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.16em] md:flex">
            <a href="#services" className="transition-colors hover:text-moss">
              Services
            </a>
            <a href="#process" className="transition-colors hover:text-moss">
              Process
            </a>
            <a href="#portfolio" className="transition-colors hover:text-moss">
              Work
            </a>
            <a href="#contact" className="transition-colors hover:text-moss">
              Contact
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href={phoneHref} className="hidden text-sm font-semibold sm:block">
              {phoneDisplay}
            </a>
            <a
              href="#contact"
              className="rounded-sm bg-forest px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sand transition-colors hover:bg-forest/90 md:px-5"
            >
              Get Estimate
            </a>
          </div>
        </div>
      </nav>

      <header className="px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-moss">
              5-star rated landscaping in Haskell, NJ
            </p>
            <h1 className="mb-6 max-w-xl text-5xl font-serif leading-[0.94] tracking-normal text-forest sm:text-6xl md:text-7xl">
              Outdoor spaces built for real life.
            </h1>
            <p className="mb-8 max-w-lg text-base leading-8 text-forest/70 md:text-lg">
              Scenic Landscaping designs and builds clean, durable landscapes for homeowners in
              Haskell, Wanaque, Ringwood, Pompton Lakes, and Northern New Jersey.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-sm bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-sand transition-colors hover:bg-forest/90"
              >
                Request Consultation
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center rounded-sm border border-forest/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:border-forest hover:bg-forest hover:text-sand"
              >
                Call {phoneDisplay}
              </a>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-forest/70">
              {trustPoints.map((point) => (
                <div key={point} className="border-l border-moss/50 pl-3">
                  {point}
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-clay/20 shadow-sm md:aspect-[5/4]">
              <img
                src={heroImg}
                alt="Hillside estate landscape with pool, manicured lawn, and tiered stone retaining walls at sunset in Haskell, NJ"
                width={1216}
                height={1536}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section id="services" className="bg-forest px-5 py-16 text-sand md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-moss">
                Services
              </p>
              <h2 className="max-w-2xl text-4xl font-serif leading-tight md:text-5xl">
                Practical landscape design with a refined finish.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-sand/65">
              From first walkthrough to final planting, the work is planned around your home,
              maintenance goals, budget, and long-term curb appeal.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="group">
                <div className="mb-5 aspect-video overflow-hidden rounded-md bg-sand/5">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={800}
                    height={512}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-moss">
                  {service.number}
                </span>
                <h3 className="mb-3 text-2xl font-serif text-sand">{service.title}</h3>
                <p className="text-sm leading-7 text-sand/65">{service.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-moss">
              Process
            </p>
            <h2 className="text-4xl font-serif leading-tight md:text-5xl">
              A clear path from first call to finished landscape.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <article key={step.title} className="border-t border-forest/15 pt-6">
                <span className="mb-4 block text-xs font-bold uppercase tracking-[0.18em] text-moss">
                  Step {index + 1}
                </span>
                <h3 className="mb-3 text-2xl font-serif">{step.title}</h3>
                <p className="text-sm leading-7 text-forest/65">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="bg-muted px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-moss">
                Recent Work
              </p>
              <h2 className="max-w-2xl text-4xl font-serif leading-tight md:text-5xl">
                Masonry, gardens, lawns, and outdoor rooms across Northern New Jersey.
              </h2>
            </div>
            <a
              href="#contact"
              className="text-xs font-bold uppercase tracking-[0.18em] text-forest underline decoration-forest/30 underline-offset-8 transition-colors hover:text-moss"
            >
              Start a similar project
            </a>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {portfolioItems.map((item) => (
              <figure
                key={item.alt}
                className={`${item.className} aspect-[4/3] overflow-hidden rounded-lg bg-clay/20`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.image === heroImg ? 1216 : 800}
                  height={item.image === heroImg ? 1536 : 512}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-moss">
              Client Perspective
            </p>
            <h2 className="text-4xl font-serif leading-tight md:text-5xl">
              Built to feel finished on day one and better over time.
            </h2>
          </div>
          <blockquote className="border-l border-moss/50 pl-6 text-2xl font-serif italic leading-snug text-forest/85 md:text-3xl">
            "Scenic Landscaping completely reimagined our backyard. Their attention to detail in
            the stone work and the variety of plants they selected was beyond what we imagined."
            <cite className="mt-5 block font-sans text-xs font-bold not-italic uppercase tracking-[0.18em] text-forest/55">
              The Sterling Estate, Wanaque
            </cite>
          </blockquote>
        </div>
      </section>

      <footer id="contact" className="border-t border-forest/10 bg-sand px-5 pb-10 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-moss">
                Contact
              </p>
              <h2 className="mb-6 text-4xl font-serif leading-tight md:text-5xl">
                Tell us what you want your outdoor space to become.
              </h2>
              <p className="mb-8 max-w-md leading-7 text-forest/65">
                Share a few details and we will follow up to discuss your property, timeline, and
                the right next step for your project.
              </p>
              <dl className="grid gap-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="mb-1 text-xs font-bold uppercase tracking-[0.16em]">Visit</dt>
                  <dd className="text-forest/70">7 Argyle Rd, Haskell, NJ 07420</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs font-bold uppercase tracking-[0.16em]">Call</dt>
                  <dd>
                    <a href={phoneHref} className="font-semibold text-forest hover:text-moss">
                      {phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs font-bold uppercase tracking-[0.16em]">Service Area</dt>
                  <dd className="text-forest/70">Haskell, Wanaque, Ringwood, Pompton Lakes</dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs font-bold uppercase tracking-[0.16em]">Hours</dt>
                  <dd className="space-y-0.5 text-forest/70">
                    <div>Mon-Fri: 8 AM-6 PM</div>
                    <div>Sat: 9 AM-2 PM</div>
                    <div>Sun: Closed</div>
                  </dd>
                </div>
              </dl>
            </div>

            <form
              className="rounded-lg bg-forest p-6 text-sand shadow-sm md:p-10"
              onSubmit={handleConsultationSubmit}
            >
              <h3 className="mb-2 text-2xl font-serif text-sand">Request a consultation</h3>
              <p className="mb-8 text-sm leading-6 text-sand/65">
                Your email app will open with these details prefilled so you can review before
                sending.
              </p>
              <div className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                    Name
                    <input
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="border-b border-sand/25 bg-transparent py-2 text-sm font-normal normal-case tracking-normal outline-none transition-colors placeholder:text-sand/40 focus:border-moss"
                    />
                  </label>
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                    Email
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="border-b border-sand/25 bg-transparent py-2 text-sm font-normal normal-case tracking-normal outline-none transition-colors placeholder:text-sand/40 focus:border-moss"
                    />
                  </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                    Phone
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="border-b border-sand/25 bg-transparent py-2 text-sm font-normal normal-case tracking-normal outline-none transition-colors placeholder:text-sand/40 focus:border-moss"
                    />
                  </label>
                  <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                    Project Type
                    <select
                      name="projectType"
                      className="border-b border-sand/25 bg-forest py-2 text-sm font-normal normal-case tracking-normal outline-none transition-colors focus:border-moss"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select one
                      </option>
                      <option>Landscape design</option>
                      <option>Masonry or patio</option>
                      <option>Planting refresh</option>
                      <option>Irrigation or maintenance</option>
                    </select>
                  </label>
                </div>
                <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                  Project Details
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="resize-none border-b border-sand/25 bg-transparent py-2 text-sm font-normal normal-case tracking-normal outline-none transition-colors placeholder:text-sand/40 focus:border-moss"
                    placeholder="Tell us about your yard, goals, timeline, and location."
                  />
                </label>
                <button
                  type="submit"
                  className="mt-2 rounded-sm bg-sand px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-moss hover:text-sand"
                >
                  Open Email Inquiry
                </button>
              </div>
            </form>
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-forest/10 pt-8 text-xs font-bold uppercase tracking-[0.16em] text-forest/45 md:flex-row md:items-center">
            <p>Copyright {new Date().getFullYear()} Scenic Landscaping</p>
            <div className="flex flex-wrap gap-5">
              <a href="#services" className="transition-colors hover:text-forest">
                Services
              </a>
              <a href="#process" className="transition-colors hover:text-forest">
                Process
              </a>
              <a href="#portfolio" className="transition-colors hover:text-forest">
                Work
              </a>
              <a href={siteUrl} className="transition-colors hover:text-forest">
                ScenicLandscaping.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
