/**
 * Pricing & checkout config for self-serve engagements.
 *
 * Stripe URLs are read from NEXT_PUBLIC_STRIPE_* env vars at build
 * time. When unset, the Buy button falls back to /contact so the page
 * still reads sensibly.
 *
 * To run a sale (e.g. soft launch), set `salePrice` and `saleLabel`
 * on a tier and point its env-var URL at a Stripe Payment Link
 * configured at the sale price. To end the sale: clear `salePrice` /
 * `saleLabel` and swap the env-var URL back to the regular Payment
 * Link.
 */

export type CheckoutOption = {
  id: string;
  label: string;
  hoursLabel: string;
  regularPrice: number;
  salePrice?: number;
  saleLabel?: string;
  effectiveHourly: number;
  saleEffectiveHourly?: number;
  /** Resolved at module load. Falls back to undefined when unset. */
  buyHref?: string;
};

const sale = {
  active: true,
  label: "Website redesign launch · 50% off",
};

function maybeSale(regular: number): number | undefined {
  return sale.active ? Math.round(regular / 2) : undefined;
}

function maybeSaleLabel(): string | undefined {
  return sale.active ? sale.label : undefined;
}

function effective(price: number, hours: number): number {
  return Math.round(price / hours);
}

export const retainer: CheckoutOption = {
  id: "retainer",
  label: "Monthly retainer",
  hoursLabel: "32 reserved hours / month",
  regularPrice: 5000,
  salePrice: maybeSale(5000),
  saleLabel: maybeSaleLabel(),
  effectiveHourly: effective(5000, 32),
  saleEffectiveHourly: sale.active
    ? effective(Math.round(5000 / 2), 32)
    : undefined,
  buyHref: process.env.NEXT_PUBLIC_STRIPE_RETAINER,
};

export const blocks: CheckoutOption[] = [
  {
    id: "block-5",
    label: "5-hour block",
    hoursLabel: "5 hours · use within 6 months",
    regularPrice: 750,
    salePrice: maybeSale(750),
    saleLabel: maybeSaleLabel(),
    effectiveHourly: effective(750, 5),
    saleEffectiveHourly: sale.active
      ? effective(Math.round(750 / 2), 5)
      : undefined,
    buyHref: process.env.NEXT_PUBLIC_STRIPE_BLOCK_5,
  },
  {
    id: "block-10",
    label: "10-hour block",
    hoursLabel: "10 hours · use within 6 months",
    regularPrice: 1400,
    salePrice: maybeSale(1400),
    saleLabel: maybeSaleLabel(),
    effectiveHourly: effective(1400, 10),
    saleEffectiveHourly: sale.active
      ? effective(Math.round(1400 / 2), 10)
      : undefined,
    buyHref: process.env.NEXT_PUBLIC_STRIPE_BLOCK_10,
  },
  {
    id: "block-20",
    label: "20-hour block",
    hoursLabel: "20 hours · use within 6 months",
    regularPrice: 2600,
    salePrice: maybeSale(2600),
    saleLabel: maybeSaleLabel(),
    effectiveHourly: effective(2600, 20),
    saleEffectiveHourly: sale.active
      ? effective(Math.round(2600 / 2), 20)
      : undefined,
    buyHref: process.env.NEXT_PUBLIC_STRIPE_BLOCK_20,
  },
];

export const saleActive = sale.active;
export const saleLabel = sale.label;

export function formatPrice(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}
