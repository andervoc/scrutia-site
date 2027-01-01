import type { Dictionary } from "./i18n/pt";

export function llms({ home: h }: Dictionary, email: string): string {
  return `# Scrutia

> ${h.description}

${h.lead} ${h.offer}

## ${h.featuresHeading}

${h.features.map(([name, text]) => `- ${name} ${text}`).join("\n")}

## ${h.desktopHeading}

${h.desktop} ${h.desktopBeta}

- [${h.downloadWindows}](https://github.com/andervoc/scrutia-site/releases/latest/download/Scrutia-windows-x64-setup.exe)
- [${h.downloadLinux}](https://github.com/andervoc/scrutia-site/releases/latest/download/Scrutia-linux-amd64.deb)

## ${h.faqHeading}

${h.faq.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

## Links

- [Página inicial](https://scrutia.com.br/)
- [Política de privacidade](https://scrutia.com.br/privacidade/)
- Contato: ${email}
`;
}
