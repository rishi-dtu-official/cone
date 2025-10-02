'use client';

import Link from 'next/link';
import { useState } from 'react';

const heroStats = [
  { label: 'Launch timeline', value: '6 weeks avg.' },
  { label: 'Lead capture increase', value: '+72%' },
  { label: 'Search visibility lift', value: '3.5×' },
];

const partnerLogos = [
  'Beacon Dental',
  'Sunrise Yoga',
  'Northloop Renos',
  'Lumen Finance',
  'PeakFit Gyms',
  'Harbor Café',
];

const impactMetrics = [
  {
    icon: '',
    label: 'Faster build cycles',
    value: '6 wks',
    description: 'Ship conversion-ready sites in two focused sprints.',
  },
  {
    icon: '',
    label: 'Organic keyword wins',
    value: '120+',
    description: 'Rank for the searches that signal high buying intent.',
  },
  {
    icon: '',
    label: 'Automations launched',
    value: '40+',
    description: 'Connect forms, CRMs, and reviews to respond instantly.',
  },
];

const servicePillars = [
  {
    eyebrow: 'Position',
    title: 'Story-driven messaging',
    summary: 'Define a voice customers believe in with sharp positioning and go-to-market clarity.',
    highlights: ['Offer architecture + value ladder', 'SEO-informed copywriting', 'Brand tone + identity refresh'],
  },
  {
    eyebrow: 'Design',
    title: 'High-converting experience',
    summary: 'Transform scrolls into sign-ups with UX patterns tuned for local discovery.',
    highlights: ['Responsive Next.js layouts', 'Component library + style system', 'Accessibility + performance QA'],
  },
  {
    eyebrow: 'Automate',
    title: 'Lead capture flywheels',
    summary: 'Pair booking, CRM, and nurture flows so every new inquiry feels personal.',
    highlights: ['CRM + calendar integrations', 'Automated replies + reminders', 'Analytics dashboards + alerts'],
  },
  {
    eyebrow: 'Grow',
    title: 'Always-on optimization',
    summary: 'Iterate with data, content, and experiments that keep you the obvious choice.',
    highlights: ['Quarterly roadmap reviews', 'Content velocity planning', 'Review + reputation playbooks'],
  },
];

const storyHighlights = [
  {
    id: 'beacon-dental',
    title: 'Beacon Dental',
    industry: 'Dental care',
    summary: 'Went from invisible online to owning “emergency dentist” searches with intake automations tied to chair availability.',
    result: '+74 monthly consults',
    signal: 'Ranking climbs within 6 weeks',
  },
  {
    id: 'sunrise-yoga',
    title: 'Sunrise Yoga',
    industry: 'Wellness studio',
    summary: 'Launched a class-first experience with pass comparisons and SMS reminders that keep mats filled.',
    result: 'Waitlists for 8 core classes',
    signal: 'Bounce rate down 43%',
  },
  {
    id: 'northloop-reno',
    title: 'Northloop Renovations',
    industry: 'Home services',
    summary: 'Revealed their craftsmanship with immersive project stories and dynamic quote flows.',
    result: '4.1× qualified leads',
    signal: 'Average project size up 28%',
  },
];

const capabilityTabs = [
  {
    label: 'Strategy',
    summary: 'A diagnostic sprint that frames audience, offer, and success metrics before design begins.',
    points: ['Persona + journey mapping', 'Competitor + SERP gap analysis', 'Measurement plan + KPI definitions'],
  },
  {
    label: 'Experience',
    summary: 'Pixel-perfect interfaces composed from reusable components and thoughtful microcopy.',
    points: ['Responsive page design system', 'Interactive modules tuned for conversions', 'CMS models for easy updates'],
  },
  {
    label: 'Growth',
    summary: 'Retention and referral loops that amplify every new launch with ongoing experimentation.',
    points: ['Quarterly CRO experiments', 'Content + review velocity dashboards', 'Always-on SEO and schema care'],
  },
];

const automationHighlights = [
  {
    title: 'Booking to CRM sync',
    description: 'Pipe scheduling data directly into your CRM with owner alerts and task automation.',
    tools: ['Calendly', 'HubSpot', 'Slack'],
    accent: 'from-emerald-400/30 via-emerald-500/10 to-transparent',
  },
  {
    title: 'Smart review prompts',
    description: 'Trigger branded review requests after visits and surface testimonials automatically.',
    tools: ['Zapier', 'Google Reviews', 'Email'],
    accent: 'from-fuchsia-400/30 via-fuchsia-500/10 to-transparent',
  },
  {
    title: 'Lead nurture drips',
    description: 'Warm prospects with sequenced follow-ups that feel bespoke while running on autopilot.',
    tools: ['ConvertKit', 'Make.com', 'SMS'],
    accent: 'from-sky-400/30 via-sky-500/10 to-transparent',
  },
];

const testimonials = [
  {
    quote: 'FornixAI felt like an in-house growth team. We launched fast, rank for every specialty, and our chairs stay full.',
    author: 'Dr. Caleb Nguyen',
    role: 'Owner, Beacon Dental',
  },
  {
    quote: 'Our yoga studio finally tells the story we live daily. Leads flow in with zero manual follow-up.',
    author: 'Mina Flores',
    role: 'Founder, Sunrise Yoga',
  },
  {
    quote: 'They paired beautiful design with transparent data. Every automation saves our crew hours weekly.',
    author: 'Tasha Reed',
    role: 'Co-owner, Northloop Renovations',
  },
];

const faqs = [
  {
    question: 'How quickly can we launch?',
    answer: 'Our sprint model ships a fully tested site in 4 to 6 days, including copy, design, and integrations. You get previews every Friday to give feedback async.',
  },
  {
    question: 'What platforms do you integrate with?',
    answer: 'We meet you where you already work be it Calendly, HubSpot, Square, ConvertKit, Google Business Profile, Webflow-to-Next migrations, and more.',
  },
  {
    question: 'Do you support ongoing optimization?',
    answer: 'Yes. Most teams partner with us on a quarterly retainer covering content, CRO experiments, and technical performance so the site keeps compounding.',
  },
  {
    question: 'Is this right for product-based businesses?',
    answer: 'We focus on service-led brands who win through expertise :dentistry, wellness, finance, home services, and boutique agencies.',
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden pb-24">
      <HeroSection />
      <PartnerStrip />
      <MetricsSection />
      <ServicesSection />
      <StoriesSection />
      <CapabilityTabsSection />
      <AutomationSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section id="top" className="section-container relative pt-28 pb-24">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-full rounded-[48px] bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.15),_transparent_60%)]" />
      <div className="grid gap-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-300">
            FornixAI
            <span className="h-1 w-1 rounded-full bg-fuchsia-400" />
            Local growth studio
          </span>
          <div className="space-y-6">
            <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Websites full of motion, clarity, and trust built for service brands ready to scale.
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              We unite positioning, design, SEO, and automation so every visit ends with a booking, a referral, or a raving review.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-[0_0_35px_rgba(255,255,255,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_15px_55px_rgba(129,140,248,0.35)]"
            >
              Book a growth audit
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/40 hover:text-white"
            >
              Explore the sprints
              <span aria-hidden className="text-lg leading-none">↘</span>
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-2xl px-5 py-4">
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.25),_transparent_65%)] blur-3xl" />
          <div className="relative space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-300">Preview the experience</p>
            <h3 className="text-2xl font-semibold text-white">Scroll interactions that invite action.</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Hero videos, testimonial carousels, animated stats, and embedded chat all wired to analytics so you know what converts.
            </p>
            <div className="grid gap-4 text-sm text-slate-200">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span>Avg. time on page</span>
                <span className="text-lg font-semibold text-white">+63%</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span>CTA engagement</span>
                <span className="text-lg font-semibold text-white">2.7×</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span>Automation handoffs</span>
                <span className="text-lg font-semibold text-white">Sub-2 min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PartnerStrip() {
  return (
    <section className="section-container" aria-label="Client logos">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/30 py-8 shadow-[0_18px_60px_rgba(15,23,42,0.45)]">
        <div className="absolute inset-0 grid-lines opacity-40" />
        <div className="relative flex items-center gap-16 overflow-hidden">
          <div className="animate-marquee flex min-w-full items-center gap-16 text-xs font-medium uppercase tracking-[0.35em] text-slate-400 md:text-sm">
            {partnerLogos.map((logo) => (
              <span key={logo} className="transition hover:text-white">
                {logo}
              </span>
            ))}
          </div>
          <div
            className="animate-marquee flex min-w-full items-center gap-16 text-xs font-medium uppercase tracking-[0.35em] text-slate-400 md:text-sm"
            aria-hidden
          >
            {partnerLogos.map((logo, index) => (
              <span key={`${logo}-${index}`} className="transition hover:text-white">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricsSection() {
  return (
    <section className="section-container pt-24">
      <SectionHeader
        eyebrow="Proof"
        title="Signals that show the site is working for you"
        description="Every engagement is designed to be measured so you can feel the difference in your calendar, not just your analytics."
      />
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {impactMetrics.map((metric) => (
          <div
            key={metric.label}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-white/25"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_65%)]" />
            <div className="relative space-y-4">
              <span className="text-3xl" aria-hidden>
                {metric.icon}
              </span>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-300">{metric.label}</p>
              <p className="text-3xl font-semibold text-white">{metric.value}</p>
              <p className="text-sm leading-relaxed text-slate-300">{metric.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="section-container pt-24">
      <SectionHeader
        eyebrow="Services"
        title="Modular sprints that plug into your team"
        description="Pick the combination of positioning, design, and automation support you need then watch your digital presence accelerate."
      />
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {servicePillars.map((pillar) => (
          <article
            key={pillar.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10 transition duration-300 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(129,140,248,0.25)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.16),_transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative space-y-4">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-300">
                {pillar.eyebrow}
              </span>
              <h3 className="text-2xl font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.summary}</p>
              <ul className="space-y-2 text-sm text-slate-300">
                {pillar.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-white/80" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StoriesSection() {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const activeStory = storyHighlights[activeStoryIndex];

  return (
    <section id="results" className="section-container pt-24">
      <SectionHeader
        eyebrow="Stories"
        title="Interactive walkthroughs of revenue wins"
        description="Toggle between recent launches to see the mix of UX, SEO, and automation that moved the needle."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-4">
          {storyHighlights.map((story, index) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStoryIndex(index)}
              className={`w-full rounded-3xl border px-5 py-4 text-left transition duration-200 ${
                index === activeStoryIndex
                  ? 'border-white/30 bg-white/10 text-white shadow-[0_20px_45px_rgba(129,140,248,0.25)]'
                  : 'border-white/10 bg-transparent text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{story.industry}</p>
                  <p className="mt-1 text-lg font-semibold">{story.title}</p>
                </div>
                <span aria-hidden>↗</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed">{story.summary}</p>
            </button>
          ))}
        </div>
        <div className="relative overflow-hidden rounded-[36px] border border-white/15 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10">
          <div className="absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.18),_transparent_70%)] blur-3xl" />
          <div className="absolute -right-32 top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.18),_transparent_70%)] blur-3xl" />
          <div className="relative space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-300">Outcome highlights</p>
            <h3 className="text-3xl font-semibold text-white">{activeStory.result}</h3>
            <p className="text-sm leading-relaxed text-slate-200">{activeStory.summary}</p>
            <div className="flex flex-wrap gap-4">
              <div className="glass-panel rounded-2xl px-5 py-4 text-sm text-slate-200">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Breakthrough metric</p>
                <p className="mt-1 text-xl font-semibold text-white">{activeStory.result}</p>
              </div>
              <div className="glass-panel rounded-2xl px-5 py-4 text-sm text-slate-200">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Supporting signal</p>
                <p className="mt-1 text-xl font-semibold text-white">{activeStory.signal}</p>
              </div>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
            >
              Request a full walkthrough <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CapabilityTabsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = capabilityTabs[activeTab];

  return (
    <section id="capabilities" className="section-container pt-24">
      <SectionHeader
        eyebrow="Capabilities"
        title="What partnering with FornixAI unlocks"
        description="Every engagement blends strategy, experience, and growth. Flip through the tabs to see how we deliver each layer."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex flex-wrap gap-3">
          {capabilityTabs.map((capability, index) => (
            <button
              key={capability.label}
              type="button"
              onClick={() => setActiveTab(index)}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                index === activeTab
                  ? 'border-white/40 bg-white/10 text-white'
                  : 'border-white/15 text-slate-300 hover:border-white/30 hover:text-white'
              }`}
            >
              {capability.label}
            </button>
          ))}
        </div>
        <div className="glass-panel relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10">
          <div className="absolute -top-16 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,_rgba(147,197,253,0.18),_transparent_70%)] blur-3xl" />
          <div className="relative space-y-5">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-300">{tab.label}</p>
            <h3 className="text-2xl font-semibold text-white">{tab.summary}</h3>
            <ul className="space-y-3 text-sm text-slate-200">
              {tab.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-white/80" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function AutomationSection() {
  return (
    <section id="automation" className="section-container pt-24">
      <SectionHeader
        eyebrow="Automation"
        title="Flows that respond before you have to"
        description="We wire up the tools you already use so your team can focus on delivery while prospects feel seen."
      />
      <div className="mt-16 flex gap-6 overflow-x-auto pb-4 pt-2 no-scrollbar snap-x snap-mandatory">
        {automationHighlights.map((automation) => (
          <div
            key={automation.title}
            className={`snap-start min-w-[280px] max-w-sm rounded-3xl border border-white/10 bg-gradient-to-br ${automation.accent} p-8 text-slate-200`}
          >
            <h3 className="text-lg font-semibold text-white">{automation.title}</h3>
            <p className="mt-3 text-sm leading-relaxed">{automation.description}</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-[0.25em] text-slate-300">
              {automation.tools.map((tool) => (
                <span key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-container pt-24">
      <SectionHeader
        eyebrow='Social proof'
        title='Owners who scale with FornixAI'
        description='We operate like an embedded digital department strategic, creative, and obsessively data-informed.'
      />
      <div className='mt-16 grid gap-8 md:grid-cols-3'>
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.author}
            className='glass-panel flex h-full flex-col justify-between rounded-3xl p-8 transition duration-300 hover:-translate-y-2 hover:border-white/25'
          >
            <blockquote className='text-sm leading-relaxed text-slate-200'>“{testimonial.quote}”</blockquote>
            <figcaption className='mt-8'>
              <p className='text-sm font-semibold text-white'>{testimonial.author}</p>
              <p className='text-xs uppercase tracking-[0.3em] text-slate-400'>{testimonial.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-container pt-24">
      <SectionHeader
        eyebrow="FAQ"
        title="Answers before you even hop on a call"
        description="If you have more questions, send them over we respond within one business day."
      />
      <div className="mt-12 space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 px-6 py-4 text-left"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{faq.question}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">{isOpen ? 'Hide answer' : 'View answer'}</p>
                </div>
                <span className={`text-lg transition ${isOpen ? 'rotate-45 text-white' : 'text-slate-400'}`} aria-hidden>
                  +
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  isOpen ? 'grid-rows-[1fr] border-t border-white/10' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden px-6 pb-6 text-sm leading-relaxed text-slate-200">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section-container pt-28">
      <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-12 text-center shadow-[0_35px_120px_rgba(129,140,248,0.25)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.25),_transparent_60%)]" />
        <div className="relative space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-200">
            Let’s grow your presence
          </span>
          <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
            Ready to make your business the obvious choice online?
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300">
            Share your goals, service mix, and market. We’ll build the roadmap, implement the site, and wire up the automations that keep leads engaged while you focus on delivery.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@fornixai.com"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
            >
              hello@fornixai.com
            </a>
            <a
              href="https://cal.com/fornixai/intro"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
            >
              Schedule a 30-min consult
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-300">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  );
}

