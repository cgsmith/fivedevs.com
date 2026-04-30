import Link from "next/link";
import { Button } from "@/components/button";
import { ClientLogos } from "@/components/client-logos";
import { Container } from "@/components/container";
import { Guarantees } from "@/components/guarantees";
import { JsonLd } from "@/components/jsonld";
import { PricingTeaser } from "@/components/pricing-teaser";
import { Eyebrow, SectionHeading } from "@/components/section-heading";
import { Testimonials } from "@/components/testimonials";
import { organizationSchema } from "@/lib/jsonld";

const services = [
  {
    title: "E-commerce + 3PL integrations",
    body:
      "Order import, inventory sync, label generation, EDI bridges, the parts of your stack nobody wants to touch. Built right, kept boring.",
  },
  {
    title: "Legacy PHP rescue",
    body:
      "Old Magento, custom CodeIgniter, Symfony 4 stuck on EOL — I read the code, write tests, and ship the upgrade without a six-month rewrite project.",
  },
  {
    title: "On-call ops + tech support",
    body:
      "Quiet, fast help when production breaks at 4pm on a Tuesday. Returned phone calls, root-caused bugs, post-mortems your team can use.",
  },
  {
    title: "Greenfield internal apps",
    body:
      "From idea to running tool in weeks: Laravel, Filament, Postgres, deployed where your team already operates.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="hero-glow" aria-hidden="true" />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <Eyebrow>Five Devs &middot; PHP since 2010</Eyebrow>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              The PHP help your{" "}
              <span className="accent-highlight text-accent">e-commerce</span>{" "}
              and{" "}
              <span className="accent-highlight text-accent">3PL</span> stack
              actually needs.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              I&rsquo;m Chris Smith. I&rsquo;ve spent fifteen years building
              the unglamorous, mission-critical glue between online stores,
              warehouses, and back offices &mdash; and quietly keeping it
              running for companies that depend on it.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact" variant="primary">
                Book an intro call &rarr;
              </Button>
              <Button href="/work" variant="secondary">
                See the work
              </Button>
            </div>
          </div>
        </Container>

        {/* Logos strip */}
        <Container className="mt-20 sm:mt-28">
          <ClientLogos />
        </Container>
      </section>

      {/* Services */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="What I do"
            title="Four things, done well, on a senior level."
            subtitle="No agency overhead. No bait-and-switch to junior devs. You hire me, you get me &mdash; and the years that come with it."
          />
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title} className="space-y-3">
                <p className="font-mono text-sm text-accent">
                  0{i + 1}
                </p>
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <Link
              href="/services"
              className="text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              See engagement options &rarr;
            </Link>
          </div>
        </Container>
      </section>

      <PricingTeaser />

      <Testimonials />

      <Guarantees />

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <Container width="narrow" className="text-center">
          <Eyebrow>Let&rsquo;s talk</Eyebrow>
          <h2 className="mt-6 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Got a PHP project that&rsquo;s been on the back burner?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Twenty minutes, no pitch deck. Tell me what&rsquo;s broken or
            stuck and I&rsquo;ll tell you whether I can help &mdash; and what
            it would take.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="primary">
              Book a call
            </Button>
            <Button
              href="mailto:chris@fivedevs.com"
              variant="ghost"
            >
              chris@fivedevs.com
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
