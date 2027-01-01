import type { Dictionary } from "../i18n/pt";
import { Alternates, LanguageLinks, site } from "../languages";

export function Home({ t, email, whatsapp }: { t: Dictionary; email: string; whatsapp: string }) {
  const h = t.home;
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(h.whatsappText)}`;
  const url = site + t.paths.home;
  const release = "https://github.com/andervoc/scrutia-site/releases/latest/download/";
  const windowsUrl = `${release}Scrutia-windows-x64-setup.exe`;
  const linuxUrl = `${release}Scrutia-linux-amd64.deb`;
  // cada idioma tem as suas capturas e a sua og.png, na pasta da própria rota
  const shotsPath = `/capturas${t.paths.home}`;
  const shot = (file: string, alt: string, lazy = true) => (
    <img className="shot" src={`${shotsPath}${file}.png`} alt={alt} width="800" height="1180" loading={lazy ? "lazy" : undefined} />
  );
  // uma entrada por passo da história, na ordem de h.features
  const stories = [
    [["captura-1-leitor", h.shotReader], ["captura-2-busca", h.shotSearch]],
    [["captura-4-estudo", h.shotEditor]],
    [["captura-6-pulpito-versiculo", h.shotVerse]],
  ];
  const shots = [...stories.flat(), ["captura-5-pulpito", h.shotPulpit]];
  const ogImage = `${url}og.png`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${site}/#empresa`, name: "Tudo Sob Controle Tecnologia Ltda", url: `${site}/`, logo: `${site}/logo/scrutia-symbol.svg`, email },
      { "@type": "WebSite", name: "Scrutia", url, inLanguage: t.lang },
      {
        "@type": "MobileApplication",
        name: "Scrutia",
        description: h.description,
        url,
        operatingSystem: "Android",
        applicationCategory: "ReferenceApplication",
        inLanguage: t.lang,
        offers: { "@type": "Offer", price: 0, priceCurrency: "BRL" },
        featureList: h.features.map(([, text]) => text),
        screenshot: shots.map(([file]) => `${site}${shotsPath}${file}.png`),
        publisher: { "@id": `${site}/#empresa` },
      },
      {
        "@type": "SoftwareApplication",
        name: "Scrutia Projeção",
        url,
        operatingSystem: "Windows, Linux",
        applicationCategory: "ReferenceApplication",
        inLanguage: t.lang,
        downloadUrl: [windowsUrl, linuxUrl],
        offers: { "@type": "Offer", price: 0, priceCurrency: "BRL" },
        publisher: { "@id": `${site}/#empresa` },
      },
    ],
  };
  return (
    <html lang={t.lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{h.title}</title>
        <meta name="description" content={h.description} />
        <link rel="canonical" href={url} />
        <Alternates page="home" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta property="og:title" content={h.ogTitle} />
        <meta property="og:description" content={h.ogDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:type" content="website" />
        <link rel="stylesheet" href="/tokens.css" />
        <link rel="stylesheet" href="/styles.css" />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content="Scrutia" />
        <meta property="og:locale" content={t.ogLocale} />
        <meta property="og:image:width" content="1024" />
        <meta property="og:image:height" content="500" />
        <meta property="og:image:alt" content={h.ogImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        {/* dado estruturado, não JavaScript; "<" escapado para não fechar a tag */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body className="home">
        <header className="site-header">
          <div className="wrap">
            <picture>
              <source srcSet="/logo/scrutia-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
              <img src="/logo/scrutia-lockup-light.svg" alt="Scrutia" width="136" height="36" />
            </picture>
            <a className="btn" href="#testar">{h.wantTest}</a>
          </div>
        </header>
        <main>
          <section className="hero wrap">
            <div>
              <h1>{h.heading} <em>{h.headingAccent}</em></h1>
              <p className="lead">{h.lead}</p>
              <p className="actions">
                <a className="btn" href="#testar">{h.wantTest}</a>
                <a href="#como">{h.seeHow}</a>
              </p>
              <p className="muted">{h.offer} {h.waitlist}</p>
            </div>
            <div className="stack">
              {shot("captura-4-estudo", h.shotEditor, false)}
              {shot("captura-5-pulpito", h.shotPulpit, false)}
            </div>
          </section>
          <section id="como" className="story wrap">
            <h2>{h.featuresHeading}</h2>
            {stories.map((images, i) => (
              <div className="step" key={h.features[i][0]}>
                <div>
                  <h3>{h.features[i][0]}</h3>
                  <p>{h.features[i][1]}</p>
                </div>
                <div className={images.length > 1 ? "pair" : "solo"}>
                  {images.map(([file, alt]) => (
                    <div key={file}>{shot(file, alt)}</div>
                  ))}
                </div>
              </div>
            ))}
            <div className="week">
              <h3>{h.features[3][0]}</h3>
              <p>{h.features[3][1]}</p>
            </div>
          </section>
          <section className="band">
            <div className="wrap">
              <h2>{h.dataHeading}</h2>
              <ul className="points">
                {h.dataPoints.map(([name, text]) => (
                  <li key={name}><strong>{name}</strong> {text}</li>
                ))}
              </ul>
              <p>{h.dataBefore}<a href={t.paths.privacy}>{h.policyLink}</a>.</p>
            </div>
          </section>
          <section className="faq wrap">
            <h2>{h.faqHeading}</h2>
            <div>
              {h.faq.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section id="testar" className="join wrap">
            <div>
              <h2>{h.habitHeading}</h2>
              <p className="lead">{h.habit}</p>
            </div>
            <div className="card">
              <h3>{h.testHeading}</h3>
              <p>{h.testIntro}</p>
              <ol aria-label={h.stepsLabel}>
                {h.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p><a className="btn" href={wa}>{h.whatsappButton}</a></p>
              <p className="muted">{h.emailBefore}<a href={`mailto:${email}`}>{email}</a>.</p>
            </div>
          </section>
          <section className="desktop wrap">
            <h2>{h.desktopHeading}</h2>
            <p>{h.desktop}</p>
            <p>{h.desktopBeta}</p>
            <p className="actions">
              <a className="btn ghost" href={windowsUrl}>{h.downloadWindows}</a>
              <a className="btn ghost" href={linuxUrl}>{h.downloadLinux}</a>
            </p>
            <p className="muted">{h.smartScreen}</p>
          </section>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <p><a href={t.paths.privacy}>{h.footerPolicy}</a></p>
            <p>{h.footerCompany}</p>
            <p>{h.footerCredits}</p>
            <LanguageLinks t={t} page="home" />
          </div>
        </footer>
      </body>
    </html>
  );
}
