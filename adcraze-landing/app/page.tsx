import { LeadForm } from "@/components/lead-form";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const trustLogos = [
    "Shopify Plus Stores",
    "B2B SaaS Teams",
    "DTC Marketplaces",
    "7-Figure Ecom Brands",
  ];

  const valueProps = [
    {
      title: "Performance-first retainers",
      description:
        "We tie our compensation to revenue goals, not vanity metrics. If we don&apos;t grow profit, you don&apos;t pay extra.",
      stat: "23:1",
      statLabel: "Average LTV:CAC ratio across retainers",
    },
    {
      title: "Channel-agnostic media buying",
      description:
        "Google, Meta, TikTok, YouTube, Programmatic—we engineer campaigns wherever your buyers convert, then optimize daily.",
      stat: "18%",
      statLabel: "Avg. CAC reduction in the first 90 days",
    },
    {
      title: "Revenue intelligence stack",
      description:
        "Source-of-truth dashboards that marry ad spend, CRM, and LTV data so your team sees exactly what&apos;s working.",
      stat: "5.5x",
      statLabel: "Blended ROAS lift for top quartile clients",
    },
  ];

  const process = [
    {
      title: "Audit & Opportunity Map",
      description:
        "We dissect your funnels, creative, offers, and attribution to surface profit drains and quick wins.",
      time: "Week 1",
    },
    {
      title: "Profit Playbook Build",
      description:
        "Roadmap with forecasted revenue impact, channel mix, and creative briefs prioritized by ROI.",
      time: "Weeks 2-3",
    },
    {
      title: "Launch & Iterate Daily",
      description:
        "Full-funnel experiments with daily pacing, budget shifts, and creative swaps fueled by live data.",
      time: "Weeks 4-6",
    },
    {
      title: "Scale With Accountability",
      description:
        "Weekly revenue reviews, transparent scorecards, and forecasting tied to your board-level targets.",
      time: "Ongoing",
    },
  ];

  const testimonials = [
    {
      quote:
        "Adcraze turned our blended ROAS around in 60 days. We went from bleeding cash to hitting our first profitable quarter while scaling spend 2.4x.",
      name: "Lena Torres",
      role: "Founder, Northbeam Commerce",
    },
    {
      quote:
        "Their team plugged into our RevOps stack on day one. The clarity on LTV:CAC and cohort retention completely changed how we budget marketing.",
      name: "Marcus Reed",
      role: "VP Growth, FleetIQ SaaS",
    },
  ];

  const faqs = [
    {
      question: "Do you manage small ad accounts?",
      answer:
        "We create outsized impact for brands spending at least $10k/month on paid ads and ready to scale efficiently.",
    },
    {
      question: "How soon can we expect results?",
      answer:
        "Quick wins surface within the first 30 days as we fix wasted spend. Full funnel transformation typically happens over a 90-day sprint.",
    },
    {
      question: "What makes your pricing performance-based?",
      answer:
        "Our retainers include a base to cover our senior team plus an upside accelerator tied directly to revenue gains we produce.",
    },
    {
      question: "Do you replace our in-house team?",
      answer:
        "We operate as your growth partner—either augmenting your marketing team or leading paid acquisition outright.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--color-background)] text-[color:var(--color-foreground)]">
      <header className="sticky top-0 z-50 border-b border-transparent bg-[color:var(--color-background)]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-2xl bg-[color:var(--color-primary)] text-lg font-bold text-white shadow-lg shadow-[color:var(--color-primary)]/40 sm:h-12 sm:w-12 sm:text-xl">
              <span className="flex h-full items-center justify-center">
                A
              </span>
            </span>
            <div>
              <p className="text-lg font-semibold tracking-tight sm:text-xl">
                Adcraze
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[color:var(--color-muted)]">
                Performance Partners
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-8 text-sm font-semibold text-[color:var(--color-foreground)] md:flex">
            <a href="#services" className="transition hover:text-[color:var(--color-primary)]">
              Services
            </a>
            <a href="#process" className="transition hover:text-[color:var(--color-primary)]">
              Process
            </a>
            <a href="#results" className="transition hover:text-[color:var(--color-primary)]">
              Results
            </a>
            <a href="#faq" className="transition hover:text-[color:var(--color-primary)]">
              FAQs
            </a>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="tel:+14695581234"
              className="text-sm font-semibold text-[color:var(--color-muted)] transition hover:text-[color:var(--color-foreground)]"
            >
              +1 (469) 558-1234
            </a>
            <a
              href="#book"
              className="flex items-center gap-2 rounded-full border border-[color:var(--color-primary)] bg-[color:var(--color-primary)] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_25px_rgba(42,127,255,0.25)] transition hover:-translate-y-0.5 hover:bg-[color:var(--color-primary-dark)]"
            >
              Book consultation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-primary)] px-4 py-2 text-sm font-semibold text-[color:var(--color-primary)] transition hover:bg-[color:var(--color-primary)] hover:text-white md:hidden"
          >
            Audit my ads
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-[color:var(--color-border)]">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0a1a35] via-[#0f274f] to-[#091428]"></div>
          <div className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-[color:var(--color-primary)]/20 blur-3xl sm:h-96 sm:w-96"></div>
          <div className="absolute -right-28 bottom-10 -z-10 h-64 w-64 rounded-full bg-[color:var(--color-accent)]/20 blur-3xl sm:h-80 sm:w-80"></div>

          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.1fr_1fr] md:py-20">
            <div className="text-white">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                Performance-Based Growth
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                Performance advertising that scales your revenue—not your costs.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/75 sm:text-xl">
                Adcraze is the partner for founders and marketing leaders tired
                of lighting budget on fire. We optimize across platforms, tie
                spend to profit, and give you crystal-clear accountability.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-5">
                  <p className="text-3xl font-semibold">47%</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">
                    Less wasted spend
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-5">
                  <p className="text-3xl font-semibold">3.4x</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">
                    Avg. ROAS lift
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-5">
                  <p className="text-3xl font-semibold">21 days</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">
                    To actionable roadmap
                  </p>
                </div>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#book"
                  className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[color:var(--color-primary)] shadow-[0_18px_35px_rgba(9,20,40,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_45px_rgba(9,20,40,0.35)]"
                >
                  Book a strategy call
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#results"
                  className="inline-flex items-center text-sm font-semibold text-white/80 transition hover:text-white"
                >
                  See proven wins
                </a>
                <span className="text-xs text-white/60">
                  Fast response. Senior strategists only.
                </span>
              </div>
            </div>
            <LeadForm />
          </div>
        </section>

        <section className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[color:var(--color-muted)]">
              Trusted by growth teams that refuse to gamble budget
            </p>
            <div className="grid w-full gap-4 sm:grid-cols-2 md:grid-cols-4">
              {trustLogos.map((logo) => (
                <div
                  key={logo}
                  className="flex h-20 items-center justify-center rounded-2xl border border-dashed border-[color:var(--color-border)] bg-[color:var(--color-background)] text-sm font-semibold text-[color:var(--color-muted)]"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)] py-20"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-primary)]">
                No-fluff growth plans
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Every engagement starts by eliminating your wasted spend.
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-muted)]">
                You get a senior team optimizing creative, bidding, offers, and
                analytics in one motion. No interns. No excuses. Just campaigns
                engineered for predictable profit.
              </p>
              <ul className="mt-6 space-y-4 text-[color:var(--color-foreground)]">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-sm font-semibold text-[color:var(--color-primary)]">
                    1
                  </span>
                  Full-funnel paid media strategy aligned to your unit economics.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-sm font-semibold text-[color:var(--color-primary)]">
                    2
                  </span>
                  Creative testing sprints driven by insight, not guesswork.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-sm font-semibold text-[color:var(--color-primary)]">
                    3
                  </span>
                  Source-of-truth reporting tied to revenue, margin, and LTV.
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-primary)] px-6 py-3 text-sm font-semibold text-[color:var(--color-primary)] transition hover:bg-[color:var(--color-primary)] hover:text-white"
                >
                  Request my audit
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span className="text-sm text-[color:var(--color-muted)]">
                  30-minute discovery. No obligations.
                </span>
              </div>
            </div>
            <div className="grid gap-6">
              {valueProps.map((item) => (
                <div
                  key={item.title}
                  className="relative overflow-hidden rounded-[26px] border border-[color:var(--color-border)] bg-[color:var(--color-background)] p-6 shadow-[0_12px_30px_rgba(9,20,40,0.06)]"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-[color:var(--color-foreground)]">
                      {item.title}
                    </h3>
                    <div className="text-right">
                      <p className="text-2xl font-semibold text-[color:var(--color-primary)]">
                        {item.stat}
                      </p>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--color-muted)]">
                        {item.statLabel}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[color:var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="results"
          className="relative border-b border-[color:var(--color-border)] bg-[#0a1428] py-20 text-white"
        >
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#132349] to-transparent"></div>
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Case Study Snapshot
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                $420k in net new revenue from the same ad budget.
              </h2>
              <p className="mt-6 text-lg text-white/70">
                A DTC wellness brand partnered with Adcraze after 8 months of
                stagnant growth. We rebuilt their funnel, overhauled creative,
                and introduced server-side attribution for accuracy.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                  <p className="text-3xl font-semibold text-white">+162%</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/60">
                    Increase in conversion rate
                  </p>
                  <p className="mt-3 text-sm text-white/70">
                    Creative iteration on top-performing hooks cut CPA by 38%.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                  <p className="text-3xl font-semibold text-white">-31%</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/60">
                    Reduction in blended CAC
                  </p>
                  <p className="mt-3 text-sm text-white/70">
                    Channel mix rebalance drove higher quality traffic to the
                    offer stack.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_30px_60px_rgba(12,26,52,0.35)]">
              <h3 className="text-xl font-semibold text-white">
                90-Day Performance Highlights
              </h3>
              <ul className="mt-6 space-y-4 text-sm text-white/75">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]"></span>
                  Multi-channel revenue dashboard with cohort-level ROAS
                  reporting launched in week 2.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]"></span>
                  24 winning creative variants with messaging tailored to top
                  customer personas.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]"></span>
                  SMS and email automation layered to recapture 19% of abandoned
                  carts.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]"></span>
                  Weekly leadership sync with transparent scorecard and next
                  experiments.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          id="process"
          className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)] py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-primary)]">
                How we partner
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Senior strategists embedded with your team, every step.
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-muted)]">
                We integrate with your stack, sync with your operators, and
                deliver proactive insights before you even ask.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {process.map((step, index) => (
                <div
                  key={step.title}
                  className="relative overflow-hidden rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-background)] p-6"
                >
                  <span className="absolute left-6 top-6 text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-primary)]">
                    {step.time}
                  </span>
                  <span className="absolute right-6 top-6 text-4xl font-semibold text-[color:var(--color-background)]">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <h3 className="mt-12 text-xl font-semibold text-[color:var(--color-foreground)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[color:var(--color-border)] bg-[color:var(--color-background)] py-20">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-primary)]">
                Real operators, real accountability
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                &ldquo;We only win when you win&rdquo; isn&apos;t copy. It&apos;s
                the contract.
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-muted)]">
                Expect radical transparency, rapid experimentation, and profit
                guardrails baked into every decision.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[0_18px_45px_rgba(9,20,40,0.08)]">
                  <p className="text-4xl font-semibold text-[color:var(--color-foreground)]">
                    92%
                  </p>
                  <p className="mt-3 text-sm text-[color:var(--color-muted)]">
                    Client retention rate over the past 24 months.
                  </p>
                </div>
                <div className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[0_18px_45px_rgba(9,20,40,0.08)]">
                  <p className="text-4xl font-semibold text-[color:var(--color-foreground)]">
                    11M+
                  </p>
                  <p className="mt-3 text-sm text-[color:var(--color-muted)]">
                    Monthly ad spend managed with profitability safeguards.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[0_18px_40px_rgba(9,20,40,0.08)]"
                >
                  <p className="text-sm leading-6 text-[color:var(--color-foreground)]">
                    “{testimonial.quote}”
                  </p>
                  <p className="mt-4 text-sm font-semibold">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-[color:var(--color-muted)]">
                    {testimonial.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="book"
          className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)] py-20"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 sm:px-8 lg:flex-row">
            <div className="flex-1 rounded-[32px] border border-[color:var(--color-border)] bg-gradient-to-br from-[rgba(42,127,255,0.08)] via-white to-white p-8 shadow-[0_24px_60px_rgba(9,20,40,0.08)]">
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                Let&apos;s uncover the revenue you&apos;re leaving on the table.
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-muted)]">
                Book a call to review your acquisition metrics, growth targets,
                and the roadblocks holding you back. Walk away with a custom
                diagnostic—whether or not we partner.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-[color:var(--color-foreground)]">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-xs font-semibold text-[color:var(--color-primary)]">
                    ✓
                  </span>
                  Benchmark your CAC, ROAS, and LTV against top performers in
                  your industry.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-xs font-semibold text-[color:var(--color-primary)]">
                    ✓
                  </span>
                  Identify quick wins to redirect wasted spend within 30 days.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-xs font-semibold text-[color:var(--color-primary)]">
                    ✓
                  </span>
                  Receive a roadmap outlining creative, channel, and CRO
                  priorities.
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://cal.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-[0_20px_35px_rgba(255,107,53,0.3)] transition hover:-translate-y-0.5 hover:bg-[#e65f2f]"
                >
                  Reserve consultation
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:hello@adcraze.com"
                  className="text-sm font-semibold text-[color:var(--color-primary)] transition hover:text-[color:var(--color-primary-dark)]"
                >
                  hello@adcraze.com
                </a>
              </div>
              <p className="mt-4 text-xs text-[color:var(--color-muted)]">
                Prefer async? Email us campaign access and we&apos;ll record a
                teardown walkthrough for your team within 48 hours.
              </p>
            </div>
            <div className="flex-1 space-y-6">
              <LeadForm />
              <div className="rounded-2xl border border-dashed border-[color:var(--color-primary)]/40 bg-[color:var(--color-background)] p-6">
                <p className="text-sm font-semibold text-[color:var(--color-primary)]">
                  Avg. response time: 2 hours
                </p>
                <p className="mt-2 text-sm text-[color:var(--color-muted)]">
                  Your message hits our senior strategist inbox—no SDR handoffs.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="border-b border-[color:var(--color-border)] bg-[color:var(--color-background)] py-16"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-primary)]">
                FAQs
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight">
                Questions we hear the most from operators like you.
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-muted)]">
                If you don&apos;t see what you&apos;re looking for, drop us a
                note at{" "}
                <a
                  href="mailto:hello@adcraze.com"
                  className="font-semibold text-[color:var(--color-primary)]"
                >
                  hello@adcraze.com
                </a>
                .
              </p>
            </div>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[0_16px_32px_rgba(9,20,40,0.05)]"
                >
                  <h3 className="text-lg font-semibold text-[color:var(--color-foreground)]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#070f1d] py-12 text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-tight">Adcraze</p>
            <p className="mt-2 max-w-md text-sm text-white/70">
              Performance-driven growth partners for e-commerce, SaaS, and
              service brands ready to scale with accountability.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 text-sm text-white/70">
            <a href="mailto:hello@adcraze.com" className="hover:text-white">
              hello@adcraze.com
            </a>
            <a href="tel:+14695581234" className="hover:text-white">
              +1 (469) 558-1234
            </a>
            <p>Dallas · Austin · Remote</p>
          </div>
          <div className="text-xs text-white/50">
            © {new Date().getFullYear()} Adcraze. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
