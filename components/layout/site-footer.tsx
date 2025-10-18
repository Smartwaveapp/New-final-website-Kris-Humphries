import Link from "next/link";

import {
  FOUNDATION_CONTACT,
  type FoundationSocialKey,
} from "@/lib/constants/contact";

const SOCIAL_ICON_PATHS: Record<FoundationSocialKey, JSX.Element> = {
  instagram: (
    <path
      d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 5.4A3.6 3.6 0 1 0 15.6 12 3.6 3.6 0 0 0 12 8.4Zm5-.9a1.05 1.05 0 1 0-1.05-1.05A1.05 1.05 0 0 0 17 7.5Zm-5 1.5A3 3 0 1 1 9 12a3 3 0 0 1 3-3Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  ),
  facebook: (
    <path
      d="M15.5 9H14a1 1 0 0 0-1 1v2h2.5l-.4 2.5H13V21h-2.5v-6.5H8V12h2.5v-2.2A3.3 3.3 0 0 1 13.9 6h1.6Z"
      fill="currentColor"
    />
  ),
  youtube: (
    <path
      d="M21.8 8.2a2.5 2.5 0 0 0-1.8-1.8C18 6 12 6 12 6s-6 0-8 .4A2.5 2.5 0 0 0 2.2 8.2 26.8 26.8 0 0 0 2 12a26.8 26.8 0 0 0 .2 3.8 2.5 2.5 0 0 0 1.8 1.8c2 .4 8 .4 8 .4s6 0 8-.4a2.5 2.5 0 0 0 1.8-1.8A26.8 26.8 0 0 0 22 12a26.8 26.8 0 0 0-.2-3.8ZM10.5 15V9l5 3Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  ),
  linkedin: (
    <path
      d="M7.6 9H5.1v11H7.6Zm9.4 2.1a3.6 3.6 0 0 0-3-1.1 3.4 3.4 0 0 0-2.8 1.7v-1.7H8.7V20h2.5v-5.1a1.8 1.8 0 0 1 3.6 0V20h2.5v-5.2a3.7 3.7 0 0 0-1.3-3.7ZM6.3 7.5a1.5 1.5 0 1 0-1.5-1.5 1.5 1.5 0 0 0 1.5 1.5Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  ),
  twitter: (
    <path
      d="M20.7 7.5a3.8 3.8 0 0 1-1.1.3 1.9 1.9 0 0 0 .8-1 3.8 3.8 0 0 1-1.2.4A1.9 1.9 0 0 0 12 8.6a5.4 5.4 0 0 1-4-2 1.9 1.9 0 0 0 .6 2.6 1.9 1.9 0 0 1-.9-.3 1.9 1.9 0 0 0 1.5 1.9 1.9 1.9 0 0 1-.9 0 1.9 1.9 0 0 0 1.8 1.4A3.8 3.8 0 0 1 8 13.8 5.4 5.4 0 0 0 10.9 15a5.4 5.4 0 0 0 5.4-5.4V9a3.8 3.8 0 0 0 1.4-1.5Z"
      fill="currentColor"
    />
  ),
};

export function SiteFooter(): JSX.Element {
  const { name, ein, email, phone, mailingAddress, quickLinks, policies, socials } =
    FOUNDATION_CONTACT;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-khf-midnight text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-khf-sunrise/80">
                {name}
              </p>
              <h2 className="mt-2 text-3xl font-semibold">Building fearless futures.</h2>
              <p className="mt-3 max-w-md text-sm text-khf-cloud/80">
                We invest in emerging leaders through basketball, mentorship, and life-skills
                programming that sparks confidence on and off the court.
              </p>
            </div>
            <div className="text-sm text-khf-cloud/70">
              <p>EIN {ein}</p>
              <p className="mt-2">{mailingAddress.street}</p>
              <p>
                {mailingAddress.city}, {mailingAddress.state} {mailingAddress.postalCode}
              </p>
              <p className="mt-2">
                <a
                  href={`mailto:${email}`}
                  className="transition hover:text-khf-sunrise focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khf-sunrise"
                >
                  {email}
                </a>
                {" • "}
                <a
                  href={`tel:${phone.replace(/[^\d]/g, "")}`}
                  className="transition hover:text-khf-sunrise focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khf-sunrise"
                >
                  {phone}
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm text-khf-cloud/80">
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-khf-cloud/70">
                Quick links
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition hover:text-khf-sunrise"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-khf-cloud/70">
                Policies
              </h3>
              <ul className="space-y-2">
                {policies.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition hover:text-khf-sunrise"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-khf-cloud/70">
              Follow the momentum
            </h3>
            <p className="max-w-sm text-sm text-khf-cloud/80">
              Join us on social to celebrate every assist, scholarship, and win for the kids we
              serve.
            </p>
            <div className="flex flex-wrap gap-3">
              {(Object.keys(socials) as FoundationSocialKey[]).map((key) => (
                <Link
                  key={key}
                  href={socials[key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit our ${key} page`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-khf-sunrise/90"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    aria-hidden
                    fill="none"
                  >
                    {SOCIAL_ICON_PATHS[key]}
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-khf-cloud/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} {name}. All rights reserved.</p>
          <p>
            Designed to uplift young people with courage, curiosity, and community.
          </p>
        </div>
      </div>
    </footer>
  );
}
