import { Mail } from "lucide-react";

// ── Edit your contact details here ──
export const contact = {
  email: "kowaraaudrey@gmail.com",
  linkedin: "https://www.linkedin.com/in/audrey-kowara-0b0a28263/", // replace with your real LinkedIn URL
  linkedinLabel: "/in/audrey-kowara", // how the link reads on the page
};

// The page ends on the picnic table: boards running across, with the contact
// details on a scalloped card laid on top of them. The seams sit every 104px
// and the grain is two passes of fine streaks, one lighter and one darker, so
// the wood reads as sawn rather than as flat brown.
const wood = {
  backgroundColor: "#B5814F",
  backgroundImage:
    "repeating-linear-gradient(0deg, rgba(84,52,26,0.55) 0 3px, rgba(84,52,26,0) 3px 104px), repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 3px, rgba(255,255,255,0) 3px 11px), repeating-linear-gradient(92deg, rgba(124,80,44,0.32) 0 6px, rgba(124,80,44,0) 6px 26px), linear-gradient(180deg, rgba(0,0,0,0.12), rgba(0,0,0,0) 30%)",
};

// A strip of the picnic blanket, run along the top edge as the border between
// the page and the table.
const blanketBorder = {
  backgroundColor: "#FFFDF5",
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(198,66,44,0.85) 0 22px, rgba(198,66,44,0) 22px 44px), repeating-linear-gradient(0deg, rgba(198,66,44,0.85) 0 22px, rgba(198,66,44,0) 22px 44px)",
};

// The scalloped edge, made by tiling circles across a layer behind the card.
// The card covers the middle, so only the bumps around the rim show, which is
// far simpler than cutting scallops out of the card itself.
const scallops = {
  backgroundImage:
    "radial-gradient(circle at 13px 13px, #EFEADC 13px, rgba(0,0,0,0) 13.5px)",
  backgroundSize: "26px 26px",
};

// One label / value row in the details column.
function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span className="w-24 flex-none text-sm font-bold uppercase tracking-[0.18em] text-ink/45">
        {label}
      </span>
      <span className="text-base font-bold text-ink md:text-lg">
        {children}
      </span>
    </div>
  );
}

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden text-ink">
      {/* the table the card is laid on */}
      <div aria-hidden className="absolute inset-0" style={wood} />

      {/* the blanket, as the border line along the top */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-11 border-b-2 border-[#8A5A2E]/40"
        style={blanketBorder}
      />

      <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-28 md:pb-24 md:pt-32">
        {/* the scallop layer, showing only around the card's edge */}
        <div className="p-3 md:p-4" style={scallops}>
          <div className="rounded-sm bg-cream px-8 py-12 shadow-lift md:px-14 md:py-14">
            <div className="grid gap-10 md:grid-cols-2 md:gap-0">
              {/* ── Left: the invitation ── */}
              <div className="md:pr-12">
                <p className="max-w-xs font-hand text-2xl leading-snug text-chai md:text-3xl">
                  let&rsquo;s connect and create something thoughtful
                </p>
                <h2 className="mt-5 text-4xl font-extrabold md:text-5xl">
                  Contact
                </h2>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-cherry px-7 py-3.5 text-base font-bold text-white shadow-soft transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60"
                >
                  <Mail className="h-5 w-5" aria-hidden />
                  Email Me
                </a>
              </div>

              {/* ── Right: the details, behind a stitched divider ── */}
              <div className="space-y-5 border-t border-dashed border-ink/20 pt-10 md:border-l md:border-t-0 md:pl-12 md:pt-0">
                <Detail label="Email">
                  <a
                    href={`mailto:${contact.email}`}
                    className="underline-offset-4 hover:text-chai hover:underline"
                  >
                    {contact.email}
                  </a>
                </Detail>
                <Detail label="LinkedIn">
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:text-chai hover:underline"
                  >
                    {contact.linkedinLabel}
                  </a>
                </Detail>

                <p className="pt-4 text-sm text-ink/55">© 2026 Audrey Kowara</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
