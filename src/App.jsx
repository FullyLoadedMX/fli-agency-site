import React, { useState } from 'react';
import {
  PhoneMissed,
  MessageSquare,
  CalendarCheck,
  ShieldCheck,
  Zap,
  Clock,
  CheckCircle2,
  ArrowRight,
  Calculator,
  Sparkles,
  Bot,
  Send,
  Lock,
  MapPin,
  Mail,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';

export default function App() {
  // Interactive Simulator State
  const [selectedTrade, setSelectedTrade] = useState('plumber');
  const [simRunning, setSimRunning] = useState(false);
  const [simStep, setSimStep] = useState(3);

  // ROI Calculator State
  const [missedCallsPerWeek, setMissedCallsPerWeek] = useState(6);
  const [avgJobValue, setAvgJobValue] = useState(250);
  const [conversionRate, setConversionRate] = useState(40);

  // Audit Form State (wired to live /api/audit Cloudflare Worker)
  const [formState, setFormState] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    tradeNiche: 'Trades & Home Services',
    monthlyMissedCalls: '10–25 missed calls/mo',
    bottleneck: '',
    website: '', // Honeypot field for spam protection
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [showPrivacy, setShowPrivacy] = useState(false);

  const tradeScenarios = {
    plumber: {
      label: 'Emergency Plumber / Heating',
      caller: 'Sarah M. (ME14)',
      incoming: 'Missed Call at 14:12 (On-site boiler service)',
      autoSms:
        "Hi! Sorry we missed your call at Apex Heating & Plumbing—we're currently on a job. Are you after an emergency repair, boiler service, or a quote? Reply here and we'll get you booked in.",
      leadReply: 'Leaking pipe under kitchen sink in Maidstone, free tomorrow morning?',
      aiQualified:
        'Urgency: High (Active Leak) • Area: ME14 • Slot Reserved: Tomorrow 09:00–11:00',
    },
    electrician: {
      label: 'Electrical Contractor',
      caller: 'Mark T. (TN9)',
      incoming: 'Missed Call at 16:45 (Consumer unit install)',
      autoSms:
        "Hi! Thanks for calling VoltRight Electrical. We couldn't pick up just now—let us know what work you need done and your postcode, and we'll text straight back.",
      leadReply: 'Need an EV charger fitted at home in Tonbridge next week.',
      aiQualified:
        'Job Type: EV Charger Install • Area: TN9 • Survey Booked: Thu 10:30',
    },
    clinic: {
      label: 'Dental / Aesthetics Clinic',
      caller: 'Chloe R. (BR1)',
      incoming: 'Missed Call at 12:30 (Reception busy)',
      autoSms:
        "Hi from Clarity Clinic! Sorry we missed your call while helping a patient. Would you like our price list or to book a consultation?",
      leadReply: 'Looking to book a hygiene appointment this Friday afternoon.',
      aiQualified:
        'Service: Hygiene Appt • Status: New Patient • Slot Held: Fri 14:15',
    },
  };

  const runSimulation = () => {
    setSimRunning(true);
    setSimStep(0);
    setTimeout(() => setSimStep(1), 500);
    setTimeout(() => setSimStep(2), 1400);
    setTimeout(() => {
      setSimStep(3);
      setSimRunning(false);
    }, 2400);
  };

  const monthlyLostRevenue = Math.round(
    missedCallsPerWeek * 4.3 * avgJobValue * (conversionRate / 100)
  );
  const annualLostRevenue = monthlyLostRevenue * 12;

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formState,
          submittedAt: new Date().toISOString(),
          source: 'fullyloadedinnovations.co.uk',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error || 'Unable to submit right now. Please try again or email us directly.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const currentScenario = tradeScenarios[selectedTrade];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                Fully Loaded <span className="text-cyan-400">Innovations</span>
              </span>
              <span className="hidden sm:block text-[11px] uppercase tracking-widest text-slate-400">
                UK AI Workflow Automation
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#problem" className="hover:text-cyan-400 transition-colors">
              Why Leads Slip
            </a>
            <a href="#demo" className="hover:text-cyan-400 transition-colors">
              Live Demo
            </a>
            <a href="#services" className="hover:text-cyan-400 transition-colors">
              Systems
            </a>
            <a href="#roi" className="hover:text-cyan-400 transition-colors">
              ROI Calculator
            </a>
          </nav>

          <a
            href="#audit"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/20 hover:bg-cyan-300 transition-all"
          >
            Free 15-Min Audit
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-900 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),_transparent_55%)]" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Built for UK Trades, Clinics & Local Service Businesses
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.1]">
              Never Miss Another Local Enquiry—
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Even When You’re On the Job.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">
              We install 24/7 missed-call text-back, instant quote qualification, and automated
              booking workflows that turn unanswered calls into booked jobs—without changing your
              phone number.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#audit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 text-base font-bold text-slate-950 shadow-lg shadow-cyan-500/25 hover:bg-cyan-300 transition-all"
              >
                Book Your Free 15-Min Workflow Audit
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-7 py-4 text-base font-semibold text-slate-200 hover:border-slate-500 hover:bg-slate-800 transition-all"
              >
                Test the Live AI Demo
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Live in 7 Days
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Keep Your Existing Number
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                UK GDPR Compliant
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 border-b border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              The Leaky Bucket
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Most local businesses don’t have a lead problem. They have a speed-to-lead problem.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <PhoneMissed className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">Voicemails Go Unreturned</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                85% of callers who hit voicemail won’t leave a message—they simply call the next
                business on Google while you’re under a sink, up a ladder, or with a patient.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">Evening Admin Burnout</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Spending two hours every night replying to Facebook messages, chasing postcodes, and
                copying details into your calendar steals your evenings and delays quotes.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">Forgotten Follow-Ups</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Without automated reminders and post-job review requests, warm quotes go cold and
                happy customers forget to leave the 5-star Google reviews that drive free local
                rank.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Live Automation Simulator */}
      <section id="demo" className="py-20 border-b border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
                Interactive Workflow Preview
              </h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                See What Happens the Second You Miss a Call
              </p>
            </div>

            {/* Niche Switcher */}
            <div className="flex flex-wrap gap-2">
              {Object.entries(tradeScenarios).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedTrade(key);
                    setSimStep(3);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                    selectedTrade === key
                      ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Left: Phone SMS Thread */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
                      <PhoneMissed className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{currentScenario.caller}</div>
                      <div className="text-xs text-rose-400">{currentScenario.incoming}</div>
                    </div>
                  </div>
                  <button
                    onClick={runSimulation}
                    disabled={simRunning}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-slate-700 disabled:opacity-50 transition-colors"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    {simRunning ? 'Running Flow...' : 'Replay Automation'}
                  </button>
                </div>

                <div className="mt-6 space-y-4">
                  {/* Step 1: Instant Auto SMS */}
                  <div
                    className={`transition-all duration-500 ${
                      simStep >= 1 ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-2'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-cyan-400">
                      <Bot className="h-3.5 w-3.5" />
                      Sent automatically in 4 seconds
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-cyan-500/15 border border-cyan-500/30 p-4 text-sm text-slate-100">
                      {currentScenario.autoSms}
                    </div>
                  </div>

                  {/* Step 2: Customer Reply */}
                  <div
                    className={`transition-all duration-500 flex flex-col items-end ${
                      simStep >= 2 ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-2'
                    }`}
                  >
                    <div className="mb-1 text-[11px] text-slate-400">Customer Reply</div>
                    <div className="max-w-md rounded-2xl rounded-tr-sm bg-slate-800 p-4 text-sm text-slate-200">
                      {currentScenario.leadReply}
                    </div>
                  </div>

                  {/* Step 3: AI Qualification & Booking */}
                  <div
                    className={`transition-all duration-500 ${
                      simStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-2'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Qualified & Synced to Your Calendar + Email
                    </div>
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs font-medium text-emerald-200">
                      {currentScenario.aiQualified}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Plain-English Workflow Summary */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <Sparkles className="h-4 w-4 text-cyan-400" />
                    What Happens Behind the Scenes
                  </div>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                    24/7 Hands-Free
                  </span>
                </div>

                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-bold text-cyan-300">
                      1
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Instant Call Detection</div>
                      <p className="text-xs text-slate-400">
                        As soon as a call goes unanswered or hits voicemail, our system triggers an
                        immediate text back so the caller stops searching Google.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-bold text-cyan-300">
                      2
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Smart Job Qualification</div>
                      <p className="text-xs text-slate-400">
                        The AI checks their postcode, confirms the service they need, and flags
                        urgent emergencies versus routine quotes.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-300">
                      3
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Direct Booking & Alert</div>
                      <p className="text-xs text-slate-400">
                        The appointment is added straight to your calendar and a clean job summary
                        is sent to your inbox before you even finish your current job.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">Zero disruption:</strong> Works alongside your
                existing UK mobile or landline number and forwards every qualified lead straight to
                your inbox and calendar.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Automation Packages */}
      <section id="services" className="py-20 border-b border-slate-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              Done-For-You Systems
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three Practical Automations That Pay for Themselves
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* System 1 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 flex flex-col justify-between hover:border-cyan-500/40 transition-colors">
              <div>
                <div className="inline-flex rounded-lg bg-cyan-500/10 p-3 text-cyan-400">
                  <PhoneMissed className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  24/7 Missed-Call & Lead Capture
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  Never lose a hot caller to a competitor again. Instant SMS follow-up captures
                  their name, postcode, and job urgency while you’re busy.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Sub-5-second automated SMS reply
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Website & Facebook lead unification
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Instant email/SMS summary to you
                  </li>
                </ul>
              </div>
              <a
                href="#audit"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
              >
                Scope this for your business <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* System 2 */}
            <div className="rounded-2xl border-2 border-cyan-500/60 bg-slate-900/70 p-8 flex flex-col justify-between relative shadow-xl shadow-cyan-500/5">
              <div className="absolute -top-3.5 right-6 rounded-full bg-cyan-400 px-3 py-0.5 text-xs font-bold text-slate-950">
                Most Popular
              </div>
              <div>
                <div className="inline-flex rounded-lg bg-cyan-500/15 p-3 text-cyan-400">
                  <Bot className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  AI Receptionist & Booking Assistant
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  Trained on your pricing, service area, and FAQs. Qualifies incoming enquiries and
                  books appointments straight into your live calendar.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Answers common service & pricing FAQs
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Filters out out-of-area time-wasters
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Direct Google / Outlook calendar sync
                  </li>
                </ul>
              </div>
              <a
                href="#audit"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors"
              >
                Book Free Workflow Audit <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* System 3 */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 flex flex-col justify-between hover:border-cyan-500/40 transition-colors">
              <div>
                <div className="inline-flex rounded-lg bg-cyan-500/10 p-3 text-cyan-400">
                  <CalendarCheck className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">Admin & Review Autopilot</h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  Eliminate no-shows, automate quote follow-ups, and turn every completed job into a
                  verified 5-star Google review on autopilot.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    24h & 2h SMS appointment reminders
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Automated 1-click Google review requests
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Unanswered quote follow-up sequences
                  </li>
                </ul>
              </div>
              <a
                href="#audit"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
              >
                Scope this for your business <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Missed-Call ROI Calculator */}
      <section id="roi" className="py-20 border-b border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 sm:p-12 shadow-2xl">
            <div className="flex items-center gap-2.5 text-cyan-400 text-sm font-semibold uppercase tracking-wider">
              <Calculator className="h-4 w-4" />
              UK Missed-Call Revenue Calculator
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              How Much Revenue Is Slipping Through Your Voicemail?
            </h2>

            <div className="mt-8 grid gap-10 md:grid-cols-12 items-center">
              <div className="md:col-span-7 space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-slate-300">Missed calls per week</span>
                    <span className="text-cyan-400 font-bold">{missedCallsPerWeek} calls/wk</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={missedCallsPerWeek}
                    onChange={(e) => setMissedCallsPerWeek(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-slate-300">Average job / customer value (£)</span>
                    <span className="text-cyan-400 font-bold">£{avgJobValue}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="2000"
                    step="25"
                    value={avgJobValue}
                    onChange={(e) => setAvgJobValue(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-slate-300">Enquiries you’d normally win (%)</span>
                    <span className="text-cyan-400 font-bold">{conversionRate}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="80"
                    step="5"
                    value={conversionRate}
                    onChange={(e) => setConversionRate(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="md:col-span-5 rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-cyan-500/10 to-slate-900 p-6 text-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Estimated Recoverable Revenue
                </div>
                <div className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
                  £{monthlyLostRevenue.toLocaleString()}
                  <span className="text-base font-medium text-slate-400">/mo</span>
                </div>
                <div className="mt-2 text-sm font-medium text-cyan-300">
                  £{annualLostRevenue.toLocaleString()} per year
                </div>
                <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                  Winning back just 1 or 2 missed jobs a month typically covers your entire
                  automation setup.
                </p>
                <a
                  href="#audit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors"
                >
                  Plug the Leak Now <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free 15-Minute Workflow Audit Form Section */}
      <section id="audit" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Pitch */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                No Hard Sell • Straightforward UK Tech Advice
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Book Your Free 15-Minute Workflow Audit
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Tell us a bit about your business and how you currently handle calls and quotes.
                We’ll map out the exact automations that will save you the most hours—and send a
                tailored breakdown straight to your inbox.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-bold text-cyan-400">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">15-Minute Bottleneck Review</h4>
                    <p className="text-xs text-slate-400">
                      We pinpoint where calls, enquiries, or admin hours are slipping away.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-bold text-cyan-400">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">7-Day Done-For-You Build</h4>
                    <p className="text-xs text-slate-400">
                      We build, test, and connect everything without disrupting your daily jobs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-bold text-cyan-400">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Go Live & Track Every Lead</h4>
                    <p className="text-xs text-slate-400">
                      Every qualified enquiry lands directly in your inbox and calendar.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 text-xs text-slate-400 flex items-center gap-3">
                <Mail className="h-5 w-5 text-cyan-400 shrink-0" />
                <div>
                  Prefer to email directly? Reach us anytime at{' '}
                  <a
                    href="mailto:hello@fullyloadedinnovations.co.uk"
                    className="font-semibold text-cyan-400 hover:underline"
                  >
                    hello@fullyloadedinnovations.co.uk
                  </a>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Audit Request Received</h3>
                    <p className="mx-auto max-w-md text-sm text-slate-300 leading-relaxed">
                      Thanks, <span className="font-semibold text-white">{formState.fullName}</span>
                      . Your details for{' '}
                      <span className="font-semibold text-white">{formState.businessName}</span>{' '}
                      have been dispatched to{' '}
                      <span className="text-cyan-400">hello@fullyloadedinnovations.co.uk</span>.
                      David will reply shortly with your tailored workflow breakdown.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          fullName: '',
                          businessName: '',
                          email: '',
                          phone: '',
                          tradeNiche: 'Trades & Home Services',
                          monthlyMissedCalls: '10–25 missed calls/mo',
                          bottleneck: '',
                          website: '',
                        });
                      }}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    {/* Honeypot Anti-Spam Field (hidden from real users) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formState.website}
                        onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                      />
                    </div>

                    {submitError && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                        <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <p>{submitError}</p>
                          <p className="mt-1">
                            You can also email us directly at{' '}
                            <a
                              href="mailto:hello@fullyloadedinnovations.co.uk"
                              className="underline font-semibold"
                            >
                              hello@fullyloadedinnovations.co.uk
                            </a>
                            .
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. James Carter"
                          value={formState.fullName}
                          onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          Business Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Carter Plumbing & Heating"
                          value={formState.businessName}
                          onChange={(e) =>
                            setFormState({ ...formState, businessName: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="james@yourbusiness.co.uk"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          Mobile / Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="07700 900077"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          Business Sector
                        </label>
                        <select
                          value={formState.tradeNiche}
                          onChange={(e) =>
                            setFormState({ ...formState, tradeNiche: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                        >
                          <option>Trades & Home Services</option>
                          <option>Dental, Medical & Aesthetics</option>
                          <option>Property, Lettings & Surveying</option>
                          <option>Legal, Accountancy & Consulting</option>
                          <option>Other Local UK Business</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          Estimated Monthly Missed Calls
                        </label>
                        <select
                          value={formState.monthlyMissedCalls}
                          onChange={(e) =>
                            setFormState({ ...formState, monthlyMissedCalls: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                        >
                          <option>Under 10 missed calls/mo</option>
                          <option>10–25 missed calls/mo</option>
                          <option>25–50 missed calls/mo</option>
                          <option>50+ missed calls/mo</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                        What’s your biggest admin or lead-handling bottleneck?
                      </label>
                      <textarea
                        rows={3}
                        placeholder="e.g. Missing calls while on site, chasing quote replies, or manually booking jobs..."
                        value={formState.bottleneck}
                        onChange={(e) => setFormState({ ...formState, bottleneck: e.target.value })}
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-4 text-base font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300 disabled:opacity-60 transition-all cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Dispatching Request...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Request My Free 15-Min Workflow Audit
                        </>
                      )}
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-400">
                      <Lock className="h-3.5 w-3.5 text-emerald-400" />
                      Protected under UK GDPR. Your details are never sold or shared.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-cyan-400 text-slate-950">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <span className="font-bold text-white">Fully Loaded Innovations</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              Maidstone, Kent, UK
            </span>
            <a
              href="mailto:hello@fullyloadedinnovations.co.uk"
              className="hover:text-cyan-400 transition-colors"
            >
              hello@fullyloadedinnovations.co.uk
            </a>
            <button
              onClick={() => setShowPrivacy(true)}
              className="hover:text-cyan-400 transition-colors underline cursor-pointer"
            >
              UK GDPR & Privacy Policy
            </button>
          </div>

          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} Fully Loaded Innovations. All rights reserved.
          </div>
        </div>
      </footer>

      {/* UK GDPR Privacy Policy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="max-w-lg w-full rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">UK GDPR & Data Privacy Notice</h3>
              <button
                onClick={() => setShowPrivacy(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
              <p>
                <strong>Data Controller:</strong> Fully Loaded Innovations (Maidstone, Kent, United
                Kingdom). Contact: <code>hello@fullyloadedinnovations.co.uk</code>.
              </p>
              <p>
                <strong>What We Collect:</strong> When you submit our Workflow Audit form, we
                collect your name, business name, email address, optional phone number, and workflow
                notes solely to respond to your enquiry and prepare your automation audit.
              </p>
              <p>
                <strong>Lawful Basis & Storage:</strong> Processed under Legitimate Interests /
                Pre-Contractual Steps (UK GDPR Article 6(1)(b) & (f)). Data is transmitted securely
                over TLS via Cloudflare Workers and is never sold or shared with third-party
                marketers.
              </p>
              <p>
                <strong>Your Rights:</strong> You may request access to, correction of, or deletion
                of your enquiry data at any time by emailing{' '}
                <code>hello@fullyloadedinnovations.co.uk</code>.
              </p>
            </div>
            <button
              onClick={() => setShowPrivacy(false)}
              className="mt-6 w-full rounded-xl bg-cyan-400 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300"
            >
              Close Notice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}