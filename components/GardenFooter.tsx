import { contact } from "@/components/ContactFooter";

// ── The footer on every garden page ──
// The email and LinkedIn addresses are edited in components/ContactFooter.tsx.

export default function GardenFooter() {
  return (
    <footer className="foot" id="contact">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="fill"
        src="/images/garden/wall-ivy-dark.webp"
        alt=""
        width={1440}
        height={2400}
        loading="lazy"
      />
      <div className="shade" aria-hidden="true" />
      <div className="w">
        <h2>Let’s connect and create something thoughtful.</h2>
        <div className="fl">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
        <p>© 2026 Audrey Kowara</p>
      </div>
    </footer>
  );
}
