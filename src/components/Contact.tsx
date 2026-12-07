import { ArrowUpRight, Download, Mail } from "lucide-react";
import Section from "@/components/Section";
import { contact } from "@/data/resume";

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Let's work together"
      description="Open to SAP BTP / ABAP consulting engagements and full-stack opportunities. Reach out directly or connect on LinkedIn."
    >
      <a
        href={`mailto:${contact.email}`}
        className="group inline-flex items-center gap-2 text-xl font-semibold text-foreground underline decoration-border decoration-2 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-2xl"
      >
        <Mail size={22} aria-hidden="true" className="text-muted group-hover:text-accent" />
        {contact.email}
      </a>

      <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted">Phone</dt>
          <dd className="tabular mt-1">
            <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="font-medium text-foreground hover:text-accent">
              {contact.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-muted">LinkedIn</dt>
          <dd className="mt-1">
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-foreground hover:text-accent"
            >
              {contact.linkedin.replace(/^linkedin\.com\/in\//, "")}
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-muted">Based in</dt>
          <dd className="mt-1 font-medium text-foreground">{contact.location}</dd>
        </div>
      </dl>

      <a
        href={contact.resumeUrl}
        download
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40 hover:bg-surface"
      >
        <Download size={16} aria-hidden="true" />
        Download full résumé (PDF)
      </a>
    </Section>
  );
}
