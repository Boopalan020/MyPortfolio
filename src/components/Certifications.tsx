import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";
import { certifications } from "@/data/resume";

/** "SAP Certified - Solution Architect - SAP BTP" -> "Solution Architect – SAP BTP" */
function shortName(name: string) {
  return name.replace(/^SAP Certified\s*-\s*/i, "").replace(/\s+-\s+/g, " – ");
}

export default function Certifications() {
  return (
    <Section
      id="certifications"
      title="Certifications"
      description="Current SAP certifications, each one verifiable on Credly."
    >
      <ul className="space-y-3">
        {certifications.map((cert, i) => (
          <li key={cert.name}>
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--i": i } as CSSProperties}
              className="cert-row group -mx-3 flex items-center gap-4 rounded-xl border border-transparent p-3 transition-colors hover:border-border hover:bg-surface sm:-mx-4 sm:gap-5 sm:p-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cert.badgeImage}
                alt=""
                width={72}
                height={72}
                loading="lazy"
                className="cert-badge h-16 w-16 shrink-0 rounded-lg object-cover ring-1 ring-border sm:h-[72px] sm:w-[72px]"
              />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug text-foreground">
                  SAP Certified · {shortName(cert.name)}
                </span>
                <span className="tabular mt-1 block text-sm text-muted">
                  {cert.credentialId && <span className="whitespace-nowrap">Exam {cert.credentialId}</span>}
                  {cert.credentialId && " · "}
                  <span className="whitespace-nowrap">Issued {cert.issueDate}</span>
                  {cert.expiryDate && (
                    <>
                      {" · "}
                      <span className="whitespace-nowrap">Valid to {cert.expiryDate}</span>
                    </>
                  )}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent">
                  Verify on Credly
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
