export function PersonSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ubeyidah",
    alternateName: ["Ubeyidah", "ubeyidah"],
    url: "https://ubeyidah.tech",
    image: "https://ubeyidah.tech/profile.jpg",
    description:
      "Software developer and computer science student in Ethiopia. Founder of WaitKit and currently building Txsure.",
    jobTitle: "Software Developer",
    nationality: {
      "@type": "Country",
      name: "Ethiopia",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "AI Agents",
      "Linux",
      "Systems Engineering",
      "Open Source Software",
      "Platform Engineering",
      "Software Engineering",
    ],
    sameAs: [
      "https://github.com/ubeyidah",
      "https://www.linkedin.com/in/ubeyidahh",
      "https://x.com/ubeyidah",
      "https://youtube.com/@ubeyidah",
      "https://medium.com/@ubeyidah",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
