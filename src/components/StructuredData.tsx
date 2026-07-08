type JsonLd = Record<string, unknown>;

interface StructuredDataProps {
  data: JsonLd | JsonLd[];
}

/** Renders JSON-LD script tags for search and answer engines. */
export default function StructuredData({ data }: StructuredDataProps) {
  const items = Array.isArray(data) ? data : [data];

  return (
    <>
      {items.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
