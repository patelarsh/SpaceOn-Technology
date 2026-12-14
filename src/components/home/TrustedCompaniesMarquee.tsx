import React from "react";
import Image from "next/image";

interface ClientLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  sizeClass: string;
}

const VERIFIED_CLIENTS: ClientLogo[] = [
  {
    id: "ijtema-india",
    name: "Ijtema India",
    src: "/images/clients/ijtema-india.png",
    width: 1024,
    height: 388,
    sizeClass: "h-9 sm:h-11",
  },
  {
    id: "ashish-vidhyalay",
    name: "Ashish Vidhyalay Kesharpura",
    src: "/images/clients/ashish-vidhyalay.png",
    width: 1024,
    height: 972,
    sizeClass: "h-12 sm:h-14",
  },
  {
    id: "origintra-exim",
    name: "Origintra Exim",
    src: "/images/clients/origintra-exim-navy.png",
    width: 1024,
    height: 292,
    sizeClass: "h-9 sm:h-11",
  },
  {
    id: "pharmovix",
    name: "Pharmovix Smart Pharma Management",
    src: "/images/clients/pharmovix-transparent.png",
    width: 564,
    height: 156,
    sizeClass: "h-9 sm:h-11",
  },
  {
    id: "orvellis",
    name: "Orvellis",
    src: "/images/clients/orvellis.png",
    width: 1024,
    height: 219,
    sizeClass: "h-7 sm:h-8",
  },
];

function ClientLogoItem({ client }: { client: ClientLogo }) {
  return (
    <div
      tabIndex={0}
      aria-label={client.name}
      title={client.name}
      className="group flex shrink-0 cursor-pointer items-center justify-center py-1 focus-visible:outline-none"
    >
      <Image
        src={client.src}
        alt={client.name}
        width={client.width}
        height={client.height}
        className={`w-auto max-w-full select-none object-contain grayscale contrast-95 opacity-60 transition-all duration-300 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100 group-focus-visible:scale-105 group-focus-visible:grayscale-0 group-focus-visible:contrast-100 group-focus-visible:opacity-100 ${client.sizeClass}`}
      />
    </div>
  );
}

export function TrustedCompaniesMarquee() {
  /* Repeat the 5-logo set 3x per half-track so full-width ultrawide screens stay densely filled without gaps */
  const trackSet = [
    ...VERIFIED_CLIENTS.map((c) => ({ c, keyPrefix: "a" })),
    ...VERIFIED_CLIENTS.map((c) => ({ c, keyPrefix: "b" })),
    ...VERIFIED_CLIENTS.map((c) => ({ c, keyPrefix: "c" })),
  ];

  return (
    <section
      aria-label="Trusted client organizations"
      className="w-full border-b border-[#D3DDD8] bg-white py-7 sm:py-8"
    >
      <div className="flex w-full flex-col gap-4 px-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6 lg:px-10">
        {/* Left inline label + vertical hairline divider */}
        <div className="flex shrink-0 items-center gap-6">
          <p className="whitespace-nowrap text-xs font-medium text-[#4A5852] sm:text-sm">
            Trusted by client organizations
          </p>
          <span
            aria-hidden="true"
            className="hidden h-7 w-px bg-[#D3DDD8] sm:block"
          />
        </div>

        {/* Full-width horizontal marquee track extending cleanly to the right edge */}
        <div
          className="marquee-container relative min-w-0 flex-1 overflow-hidden py-1 motion-reduce:hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 2.5%, black 96%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 2.5%, black 96%, transparent)",
          }}
        >
          <div className="marquee-track items-center">
            <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
              {trackSet.map(({ c, keyPrefix }) => (
                <ClientLogoItem key={`${keyPrefix}-${c.id}`} client={c} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
            >
              {trackSet.map(({ c, keyPrefix }) => (
                <ClientLogoItem key={`dup-${keyPrefix}-${c.id}`} client={c} />
              ))}
            </div>
          </div>
        </div>

        {/* Clean static layout when reduced motion is active */}
        <div className="hidden min-w-0 flex-1 flex-wrap items-center gap-10 motion-reduce:flex">
          {VERIFIED_CLIENTS.map((client) => (
            <ClientLogoItem key={client.id} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
