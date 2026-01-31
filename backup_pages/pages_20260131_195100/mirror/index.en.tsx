// src/pages/mirror/index.en.tsx
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

export default function MirrorIndexEN() {
  return (
    <>
      <Head>
        <title>Gen-Cog Mirror™ | Gensiyo</title>
        <meta
          name="description"
          content="See how you think → Train to think better → Amplify thinking with AI → Help teams think smarter. Gen-Cog Mirror™ is the cognitive infrastructure of Gensiyo."
        />
        <meta property="og:title" content="Gen-Cog Mirror™ | Gensiyo" />
        <meta
          property="og:description"
          content="From cognitive awareness to metacognitive training, to AI coaching and organizational intelligence."
        />
      </Head>

      {/* ========== Hero ========== */}
      <section className="relative border-b">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/illustrations/gen-cog-mirror-hero.jpg"
            alt="Gen-Cog Mirror — Cognitive Growth"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-purple-700/15 to-slate-900/25" />
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] md:bg-white/35" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
                🧠 Gen-Cog Mirror™
              </h1>
              <p className="mt-5 text-gray-800 text-lg leading-relaxed">
                This is more than a project—it’s a{" "}
                <strong>cognitive infrastructure</strong> for the future. In an
                era of complexity and information overload, Gen-Cog Mirror™
                helps you think clearly, adapt intelligently, and collaborate
                meaningfully.
              </p>
              <p className="mt-4 text-gray-800">
                🧠 Welcome to Gen-Cog Mirror™. This is not the beginning of a
                test—it is the gateway to <strong>cognitive awareness</strong>.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/mirror/alpha"
                  className="inline-flex items-center px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Start Self-Awareness
                </Link>
                <Link
                  href="/mirror/mission"
                  className="inline-flex items-center px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition"
                >
                  Discover the Mirror Mission
                </Link>
              </div>
            </div>

            <div className="relative w-full h-80 lg:h-96">
              <Image
                src="/assets/illustrations/gen-cog-mirror-hero.jpg"
                alt="Gen-Cog Mirror illustration"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========== Three-Step Guide ========== */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold">
              From Awareness to Collaboration: Your Cognitive Growth Path
            </h2>
            <p className="text-gray-600 mt-2">
              See how you think → Train to think better → Build smarter
              decisions with your team
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Alpha · Cognitive Awareness",
                desc: "Identify thinking patterns and biases, generate your cognitive profile.",
                href: "/mirror/alpha",
                icon: "🪞",
              },
              {
                title: "Beta · Metacognitive Training",
                desc: "Plan–Monitor–Evaluate–Adjust, daily light tasks with real-time feedback.",
                href: "/mirror/beta",
                icon: "🎯",
              },
              {
                title: "Pro/Enterprise · Collaborative Intelligence",
                desc: "AI coaching, cognitive maps, team profiles, and strategic retrospectives.",
                href: "/mirror/pro",
                icon: "🤝",
              },
            ].map((b) => (
              <Link
                key={b.title}
                href={b.href}
                className="group rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition"
              >
                <div className="text-3xl">{b.icon}</div>
                <div className="mt-3 text-lg font-semibold">{b.title}</div>
                <p className="mt-2 text-gray-600">{b.desc}</p>
                <span className="mt-4 inline-flex items-center text-blue-600 group-hover:gap-1 transition">
                  Learn more
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Versions ========== */}
      <section className="bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold">Choose Your Mirror Version</h2>
            <p className="text-gray-600 mt-2">
              From self-awareness to organizational intelligence—upgrade your
              cognition step by step
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {[
              {
                name: "Alpha",
                desc: "Self-awareness engine: questionnaire + light tasks + profile report",
                cta: "Start",
                href: "/mirror/alpha",
                badge: "Free",
              },
              {
                name: "Beta",
                desc: "Metacognitive training: daily tasks + real-time feedback + weekly report",
                cta: "Enter",
                href: "/mirror/beta",
                badge: "New",
              },
              {
                name: "Pro",
                desc: "AI coach + cognitive map + advanced reports",
                cta: "Request Trial",
                href: "/mirror/pro",
                badge: "Hot",
              },
              {
                name: "Enterprise",
                desc: "Team profile + decision reviews + strategy sandbox + SLA",
                cta: "Enterprise Inquiry",
                href: "/mirror/enterprise",
                badge: "SLA",
              },
            ].map((v) => (
              <div
                key={v.name}
                className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{v.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 border">
                    {v.badge}
                  </span>
                </div>
                <p className="mt-3 text-gray-600 flex-1">{v.desc}</p>
                <Link
                  href={v.href}
                  className={`mt-5 inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium ${
                    v.name === "Pro"
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : v.name === "Enterprise"
                      ? "border border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                      : "bg-gray-900 text-white hover:bg-black"
                  } transition`}
                >
                  {v.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Roadmap ========== */}
      <section className="bg-gray-100 border-t">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="text-2xl font-bold mb-6">Join Us</h2>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed mb-10">
            The era where cognition equals productivity is coming. Our vision is
            to enable your dynamic cognitive growth, maximize your potential
            value, and foster decentralized innovation experiments through a
            trusted cognitive economy ecosystem—making you a pioneer and leader
            of the future cognitive economy.
          </p>

          <div className="relative w-full max-w-3xl mx-auto">
            <Image
              src="/assets/illustrations/mirror-roadmap.png"
              alt="Gen-Cog Mirror Product Roadmap"
              width={1200}
              height={700}
              className="rounded-lg shadow-lg object-contain w-full h-auto"
            />
          </div>

          <div className="mt-8">
            <Link
              href="/mirror/alpha"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Start Free Experience
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

