/**
 * Renders the "Trusted by" strip on the home page.
 *
 * Currently uses styled text wordmarks. To swap in real logos later:
 *   1. Drop SVG/PNG into /public/logos/<slug>.svg
 *   2. Add a `logo` field to the matching entry below
 *   3. Update the JSX to render <img> when `logo` is present
 *
 * Get explicit permission from each client before publishing real
 * marks — see STRATEGY.md.
 */

type Client = {
  name: string;
  /** Optional URL the wordmark links to. Omit for non-linked. */
  href?: string;
};

const clients: Client[] = [
  { name: "Americold", href: "https://www.americold.com" },
  { name: "Butcher Box", href: "https://www.butcherbox.com" },
  { name: "Perfect Bar", href: "https://www.perfectsnacks.com" },
  { name: "Pritikin Foods" },
  { name: "Potawatomi Business Development" },
  { name: "Fortune Fulfillment" },
  { name: "Vanderose Farms" },
  { name: "PERC Engage", href: "https://percengage.com" },
];

export function ClientLogos() {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
        Trusted by teams at
      </p>
      <ul className="mt-7 grid grid-cols-2 items-center gap-x-10 gap-y-6 sm:grid-cols-4">
        {clients.map((c) => {
          const wordmark = (
            <span className="block font-serif text-lg leading-tight tracking-tight text-ink-soft transition-colors group-hover:text-ink sm:text-xl">
              {c.name}
            </span>
          );
          return (
            <li
              key={c.name}
              className="group flex min-h-[44px] items-center justify-center text-center"
            >
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  aria-label={c.name}
                >
                  {wordmark}
                </a>
              ) : (
                wordmark
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
