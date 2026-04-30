/**
 * Emits a JSON-LD <script> tag. Pass any schema.org-shaped object.
 * Safe for Server Components.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
