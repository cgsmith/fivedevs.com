import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/section-heading";
import type { Metadata } from "next";

const calLink = "https://cal.com/cgsmith/kickoff";

export const metadata: Metadata = {
  title: "Thanks — let's get started",
  description:
    "Your purchase is confirmed. Book your kickoff call and Chris will be in touch within one business day.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container width="narrow">
        <Eyebrow>Confirmed</Eyebrow>
        <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          You&rsquo;re in. Thank you.
        </h1>
        <p className="mt-7 text-lg leading-relaxed text-ink-soft">
          Stripe has the receipt on the way. Here&rsquo;s what happens
          next &mdash; in this order.
        </p>

        <ol className="mt-12 space-y-8">
          <li className="flex gap-5">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-accent/10 font-mono text-sm font-medium text-accent">
              1
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold text-ink">
                Book your kickoff call
              </h2>
              <p className="mt-2 text-ink-soft">
                Twenty minutes. Bring access details, repos, and the
                short list of what you want to tackle first. Pick any
                slot that works.
              </p>
              <Button
                href={calLink}
                variant="primary"
                className="mt-5"
              >
                Open my calendar &rarr;
              </Button>
            </div>
          </li>

          <li className="flex gap-5">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-accent/10 font-mono text-sm font-medium text-accent">
              2
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold text-ink">
                Watch your inbox
              </h2>
              <p className="mt-2 text-ink-soft">
                I&rsquo;ll send a short onboarding note within one
                business day &mdash; what to expect, how I track time,
                and a one-page mutual NDA if you&rsquo;d like one. If
                you don&rsquo;t see anything by tomorrow afternoon,
                check spam, then{" "}
                <a
                  href="mailto:chris@fivedevs.com"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  chris@fivedevs.com
                </a>
                .
              </p>
            </div>
          </li>

          <li className="flex gap-5">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-accent/10 font-mono text-sm font-medium text-accent">
              3
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold text-ink">
                We get to work
              </h2>
              <p className="mt-2 text-ink-soft">
                After the kickoff, work starts the same week. You
                get weekly updates by default; daily if your retainer
                or block is in active mode.
              </p>
            </div>
          </li>
        </ol>

        <hr className="my-16 border-line/70" />
        <p className="text-sm text-muted">
          Need to reach me before the kickoff?{" "}
          <a
            href="mailto:chris@fivedevs.com"
            className="text-ink underline underline-offset-4"
          >
            chris@fivedevs.com
          </a>
        </p>
      </Container>
    </section>
  );
}
