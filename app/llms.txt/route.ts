import { phoneNumberDisplay, whatsAppPhoneNumber } from "@/lib/contact";
import { SERVICES, serviceHref } from "@/lib/services";

// Built once at build time from the same data as the service pages, so it never drifts
export const dynamic = "force-static";

const SITE = "https://www.plutocool.com";

export function GET() {
  const services = SERVICES.map(
    ({ slug, title, summary }) => `- [${title}](${SITE}${serviceHref(slug)}): ${summary}`,
  ).join("\n");

  const body = `# Pluto Cool Technical Services

> Technical services company in Dubai, UAE: AC repair & maintenance, AC duct & coil cleaning, AC installation, MEP services & annual maintenance contracts (AMC), painting, and HVAC ducting & VAV systems for homes and businesses.

## Services

${services}

## Company

- [Home](${SITE}/): Overview of all services
- [All services](${SITE}/services): Every service with a short description
- [About](${SITE}/about): Who we are and how we work
- [Contact](${SITE}/contact): Phone, WhatsApp and email

## Contact

- Phone: ${phoneNumberDisplay}
- WhatsApp: https://wa.me/${whatsAppPhoneNumber}
- Email: hello@plutocool.com
- Area served: Dubai, UAE
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
