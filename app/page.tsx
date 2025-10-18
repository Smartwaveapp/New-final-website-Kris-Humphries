import Image from "next/image";
import Link from "next/link";

const STAT_CALL_OUTS = [
  { label: "Camp scholarships awarded", value: "420+" },
  { label: "Mentor hours logged", value: "1,800" },
  { label: "Cities we serve", value: "12" },
];

const PROGRAM_PILLARS = [
  {
    title: "Play with confidence",
    description:
      "High-energy camps and clinics that build skills, teamwork, and self-belief with pro-level coaching.",
  },
  {
    title: "Grow with mentors",
    description:
      "Weekly mentoring sessions pair students with athletes, entrepreneurs, and artists who spark new possibilities.",
  },
  {
    title: "Lead in community",
    description:
      "Service projects and leadership labs help participants design the change they want to see in their neighborhoods.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-24">
      <section className="relative overflow-hidden rounded-[var(--radius-khf-xl)] bg-white/90 p-8 shadow-khf-soft ring-1 ring-white/40 sm:p-12 lg:p-16">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-br from-khf-cloud/80 via-white to-khf-azure/30"
        />
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-khf-sunrise/40 blur-3xl" />
        <div className="absolute -left-20 bottom-10 h-56 w-56 rounded-full bg-khf-lime/30 blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-khf-muted">
              Kris Humphries Foundation
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Fueling joyful play and bold futures for every kid who loves the game.
            </h1>
            <p className="max-w-2xl text-base text-khf-muted/90 sm:text-lg">
              We activate courts, classrooms, and communities with programming that blends
              basketball, wellness, and real-world mentorship. The result? Young leaders ready to
              take the next shot in sport and life.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/register" className="btn-primary">
                Register for a program
                <svg
                  aria-hidden
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="m9 6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-full border border-khf-sunrise px-5 py-3 text-sm font-semibold text-khf-sunrise transition hover:border-khf-sunrise/70 hover:text-khf-sunrise/80"
              >
                Support the mission
              </Link>
            </div>
            <dl className="mt-4 grid gap-6 text-sm sm:grid-cols-3 sm:text-base">
              {STAT_CALL_OUTS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/95 p-4 text-center shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
                >
                  <dt className="text-xs uppercase tracking-[0.3em] text-khf-muted/70">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 text-3xl font-semibold text-khf-midnight">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative flex w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-[var(--radius-khf-xl)] bg-white/75 p-6 shadow-[0_28px_60px_rgba(15,23,42,0.18)] backdrop-blur">
              <div className="absolute inset-0 bg-gradient-to-br from-khf-sunrise/35 via-transparent to-khf-azure/35" />
              <Image
                src="/assets/hero/hero-abstract.svg"
                alt="Youth athletes smiling on the court"
                width={440}
                height={440}
                className="relative"
                priority
              />
              <p className="relative mt-4 text-center text-sm text-khf-muted/90">
                "Every child deserves a team that believes in them. We show up with energy, access,
                and love."
              </p>
              <p className="relative mt-3 text-xs uppercase tracking-[0.3em] text-khf-muted/70">
                - Kris Humphries
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-10 rounded-[var(--radius-khf-xl)] bg-white/70 p-8 shadow-khf-soft ring-1 ring-white/50 sm:p-12">
        <div className="flex flex-col gap-4 text-center">
          <h2 className="text-3xl font-semibold text-khf-midnight">How we coach for life</h2>
          <p className="text-base text-khf-muted/90 sm:text-lg">
            Our programs pair on-court reps with holistic supports that spark confidence, curiosity,
            and community impact.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PROGRAM_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col gap-3 rounded-3xl bg-khf-cloud/80 p-6 text-left shadow-inner ring-1 ring-white/40"
            >
              <h3 className="text-xl font-semibold text-khf-midnight">
                {pillar.title}
              </h3>
              <p className="text-sm text-khf-muted/90">{pillar.description}</p>
              <Link
                href="/impact"
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-khf-sunrise"
              >
                Explore stories
                <svg
                  aria-hidden
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 5v14m7-7H5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-[var(--radius-khf-xl)] bg-gradient-to-br from-khf-sunrise/90 via-khf-coral/70 to-khf-azure/80 p-8 text-white shadow-khf-soft sm:p-12">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-semibold">Coaches, partners, and dreamers welcome</h2>
          <p className="max-w-3xl text-base text-white/80 sm:text-lg">
            Bring a clinic to your neighborhood, sponsor scholarships, or volunteer your zone of
            genius. There are countless ways to invest in young leaders who are ready to shine.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/sponsor"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-khf-midnight transition hover:bg-white/90"
          >
            Become a sponsor
          </Link>
          <Link
            href="/volunteer"
            className="inline-flex items-center gap-2 rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:text-white/90"
          >
            Volunteer with us
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:text-white/90"
          >
            Contact the team
          </Link>
        </div>
      </section>
    </div>
  );
}
