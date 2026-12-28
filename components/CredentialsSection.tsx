const credentials = [
  {
    name: "Meta Front-End Developer Professional Certificate",
    issuer: "Coursera",
    url: "https://coursera.org/verify/professional-cert/3LJZ878VQ2ZL",
  },
  {
    name: "AWS Partner: Technical Accredited",
    issuer: "Amazon Web Services",
    url: "https://www.credly.com/badges/69e157bc-1edf-4e84-80fd-ffad6806be50",
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/vuaihqpfgz73",
  },
];

export const CredentialsSection = () => (
  <section id="credentials" className="py-20">
    <h2 className="mb-10 text-4xl font-bold text-white">
      Certifications &amp; Languages
    </h2>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {credentials.map((credential) => (
        <a
          key={credential.name}
          href={credential.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-gray-800 p-5 transition-colors hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          <p className="font-semibold text-white">{credential.name}</p>
          <p className="mt-1 text-sm text-blue-400">{credential.issuer}</p>
        </a>
      ))}
      <div className="rounded-lg bg-gray-800 p-5">
        <p className="font-semibold text-white">Languages</p>
        <p className="mt-1 text-sm text-gray-300">English (C1) · Spanish (Native)</p>
      </div>
    </div>
  </section>
);
