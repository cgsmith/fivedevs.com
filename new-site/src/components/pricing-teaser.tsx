import { Container } from "./container";
import { Eyebrow } from "./section-heading";
import { Button } from "./button";
import {
  blocks,
  formatPrice,
  retainer,
  saleActive,
  saleLabel,
  type CheckoutOption,
} from "@/lib/pricing";

function priceText(option: CheckoutOption): string {
  return option.salePrice !== undefined
    ? formatPrice(option.salePrice)
    : formatPrice(option.regularPrice);
}

function strikeText(option: CheckoutOption): string | null {
  return option.salePrice !== undefined
    ? formatPrice(option.regularPrice)
    : null;
}

export function PricingTeaser() {
  const smallestBlock = blocks[0];
  const items: Array<{
    option: CheckoutOption;
    title: string;
    sub: string;
    perSuffix?: string;
    buyLabel: string;
  }> = [
    {
      option: smallestBlock,
      title: smallestBlock.label,
      sub: "First time working together? Start small.",
      buyLabel: "Buy 5 hours",
    },
    {
      option: retainer,
      title: retainer.label,
      sub: retainer.hoursLabel,
      perSuffix: "/mo",
      buyLabel: "Subscribe",
    },
  ];

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <Eyebrow>Quick start</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Self-serve, two doors in.
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              No discovery call required if you&rsquo;re ready to go.
              {saleActive ? (
                <>
                  {" "}
                  <span className="font-medium text-accent">
                    {saleLabel}
                  </span>{" "}
                  is live.
                </>
              ) : null}
            </p>
          </div>
          <a
            href="/services"
            className="text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            All engagement options &rarr;
          </a>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map(({ option, title, sub, perSuffix, buyLabel }) => {
            const wired = !!option.buyHref;
            const strike = strikeText(option);
            return (
              <li
                key={option.id}
                className="flex flex-col rounded-2xl border border-line/80 bg-cream-soft p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {title}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-muted">{sub}</p>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-3xl font-semibold tracking-tight text-ink">
                    {priceText(option)}
                    {perSuffix ? (
                      <span className="text-base font-normal text-muted">
                        {perSuffix}
                      </span>
                    ) : null}
                  </span>
                  {strike ? (
                    <span className="text-lg text-muted line-through">
                      {strike}
                    </span>
                  ) : null}
                </div>

                <div className="mt-7">
                  <Button
                    href={option.buyHref ?? "/contact"}
                    variant="primary"
                  >
                    {wired ? `${buyLabel} →` : "Talk first →"}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
