import Image from "next/image";
import { BadgeCheck, Download, Mail, MapPin } from "lucide-react";
import SideNav from "@/components/SideNav";
import ThemeToggle from "@/components/ThemeToggle";
import GithubIcon from "@/components/icons/GithubIcon";
import LinkedinIcon from "@/components/icons/LinkedinIcon";
import { certifications, contact, tagline } from "@/data/resume";

const certYears = Array.from(
  new Set(certifications.map((cert) => cert.issueDate.split(" ").pop()))
).join(" & ");

const SOCIALS = [
  { label: "LinkedIn", href: contact.linkedinUrl, icon: LinkedinIcon },
  { label: "GitHub", href: contact.githubUrl, icon: GithubIcon },
  { label: "Email", href: `mailto:${contact.email}`, icon: Mail },
];

/** Intro column: sticky on desktop, the top of the page on mobile. */
export default function Hero() {
  return (
    <header
      id="hero"
      className="flex flex-col justify-between pt-10 pb-8 lg:sticky lg:top-0 lg:h-screen lg:w-[46%] lg:py-16"
    >
      <div>
        <Image
          src="/images/profile-v2.jpg"
          alt={`Portrait of ${contact.name}`}
          width={800}
          height={800}
          priority
          sizes="96px"
          className="h-20 w-20 rounded-full object-cover ring-1 ring-border sm:h-24 sm:w-24 lg:h-20 lg:w-20"
        />

        <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{contact.name}</h1>
        <p className="mt-3 text-lg font-medium text-foreground sm:text-xl">{contact.title}</p>
        <p className="mt-4 max-w-sm leading-relaxed text-muted">{tagline}</p>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={14} aria-hidden="true" />
          {contact.location}
        </p>

        {certifications.length > 0 && (
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <ul className="flex gap-2" aria-label="SAP certifications, verifiable on Credly">
              {certifications.map((cert) => (
                <li key={cert.name}>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Verify ${cert.name} on Credly`}
                    aria-label={`Verify ${cert.name} on Credly (opens in a new tab)`}
                    className="block h-11 w-11 overflow-hidden rounded-md bg-surface ring-1 ring-border transition-transform duration-200 ease-out hover:-translate-y-0.5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cert.badgeImage} alt="" width={44} height={44} className="h-full w-full object-contain" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm leading-snug">
              <span className="block font-semibold whitespace-nowrap text-foreground">
                {certifications.length} SAP certifications · {certYears}
              </span>
              <span className="text-muted">Each one verifiable on Credly</span>
            </p>
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#certifications"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-contrast transition-[filter,transform] duration-100 hover:brightness-110 active:scale-[0.97]"
          >
            <BadgeCheck size={17} aria-hidden="true" />
            Verify certifications
          </a>
          <a
            href={contact.resumeUrl}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40 hover:bg-surface"
          >
            <Download size={16} aria-hidden="true" />
            Résumé
          </a>
        </div>

        <div className="mt-10">
          <SideNav />
        </div>
      </div>

      <div className="mt-10 flex items-center gap-1">
        {SOCIALS.map(({ label, href, icon: Icon }) => {
          const external = href.startsWith("http");
          return (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={external ? `${label} (opens in a new tab)` : label}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <Icon size={20} />
            </a>
          );
        })}
        <span aria-hidden="true" className="mx-2 hidden h-5 w-px bg-border lg:block" />
        <span className="hidden lg:block">
          <ThemeToggle />
        </span>
      </div>
    </header>
  );
}
