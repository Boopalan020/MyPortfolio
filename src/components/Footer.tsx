import { contact } from "@/data/resume";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border pt-6 text-sm text-muted">
      <p>
        © {year} {contact.name}. Built with Next.js and Tailwind CSS, deployed on Vercel.
      </p>
    </footer>
  );
}
