"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Star,
  Brain,
  Stethoscope,
  HeartPulse,
  MessageCircle,
  Search,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

export default function LandingPage() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userId = localStorage.getItem("userId");
    if (token && userId) {
      setIsAuthenticated(true);
    }
  }, []);

  const features = [
    {
      icon: Brain,
      image: "/card-notes.jpg",
      title: "Symptom analysis",
      description:
        "Describe what you feel in plain language. The assistant matches it against 41 conditions and 131 tracked symptoms.",
    },
    {
      icon: Stethoscope,
      image: "/card-pulse.jpg",
      title: "Treatment guidance",
      description:
        "See likely next steps, common medications, and which specialist is the right person to consult.",
    },
    {
      icon: HeartPulse,
      image: "/card-pulse.jpg",
      title: "Confidence you can read",
      description:
        "Every result includes a confidence score so you know how strongly the evidence supports the suggestion.",
    },
    {
      icon: Shield,
      image: "/card-notes.jpg",
      title: "Private by default",
      description:
        "Your conversations stay on this device. SymptomAI does not share health information with third parties.",
    },
  ];

  const stats = [
    {
      number: "41+",
      label: "Conditions covered",
      note: "From the condition library",
      detail: "What you describe is compared with a set of conditions, then the closest matches are shown with a confidence score.",
      icon: Stethoscope,
    },
    {
      number: "131",
      label: "Symptoms tracked",
      note: "Everyday language counts",
      detail: "Fever, cough, headache, and the details around them are weighted. You do not need medical wording.",
      icon: Brain,
    },
    {
      number: "24/7",
      label: "Always available",
      note: "No appointment needed",
      detail: "Start a check when symptoms show up. The assistant is here at night, on a weekend, or between visits.",
      icon: Clock,
    },
    {
      number: "100%",
      label: "Kept private",
      note: "Stays on this device",
      detail: "The conversation is not shared with a third party. It is guidance you can read, then decide what to do next.",
      icon: Shield,
    },
  ];

  const testimonials = [
    {
      name: "Dr. Kanimba Tressor",
      role: "Healthcare professional",
      content:
        "Useful for a first pass. The treatment notes and confidence score make the suggestion easier to explain to a patient.",
      image: "/avatar-tressor.jpg",
    },
    {
      name: "Prof. Muneza Peter",
      role: "Regular user",
      content:
        "I described symptoms the way I would to a friend. It pointed me toward the right kind of care instead of a long list of possibilities.",
      image: "/avatar-peter.jpg",
    },
    {
      name: "Mr. Karekezi Rodriguez",
      role: "Medical consultant",
      content:
        "The symptom weighting is the part I trust. It does not pretend to be a diagnosis, and it says so clearly.",
      image: "/avatar-rodriguez.jpg",
    },
  ];

  const team = [
    { name: "Mugisha Pacifique", role: "Lead developer", image: "/avatar-pacifique.jpg", bio: "Full-stack and AI" },
    { name: "Ruyange Arnold", role: "Backend engineer", image: "/avatar-arnold.jpg", bio: "Systems and data" },
    { name: "Nyumbayire Laurent", role: "Frontend developer", image: "/avatar-laurent.jpg", bio: "Interface design" },
    { name: "Mbabazi Christopher", role: "Product manager", image: "/avatar-christopher.jpg", bio: "Healthcare product" },
  ];

  const steps = [
    {
      step: "01",
      title: "Describe your symptoms",
      description: "Write what you are experiencing. Everyday language is enough.",
      icon: MessageCircle,
    },
    {
      step: "02",
      title: "Review the analysis",
      description: "See the closest matches, a confidence score, and the reasoning behind them.",
      icon: Search,
    },
    {
      step: "03",
      title: "Decide the next step",
      description: "Leave with precautions, treatment notes, and the specialist to contact.",
      icon: FileText,
    },
  ];

  const goToApp = () => router.push(isAuthenticated ? "/dashboard" : "/signup");

  const renderStat = (stat: (typeof stats)[number], className = "") => (
    <article key={stat.label} className={`glass flex shrink-0 flex-col rounded-3xl p-6 ${className}`}>
      <p className="text-4xl font-semibold tracking-tight text-blue-900 dark:text-white">{stat.number}</p>
      <h3 className="mt-3 text-lg font-medium">{stat.label}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-blue-700 dark:text-slate-300">{stat.detail}</p>
      <div className="mt-6 flex items-center gap-3 border-t border-white/60 pt-5 dark:border-white/10">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
          <stat.icon className="h-4 w-4" />
        </span>
        <span className="text-sm text-blue-600 dark:text-slate-300">{stat.note}</span>
      </div>
    </article>
  );

  return (
    <div className="min-h-screen bg-transparent text-blue-900 dark:text-slate-100">
      <header className="sticky top-4 z-50 px-4">
        <div className="glass mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 rounded-full px-2 shadow-lg sm:px-3">
          <a href="#top" className="flex shrink-0 items-center gap-2 pl-1">
            <img src="/assistant.jpg" alt="" className="h-9 w-9 rounded-full object-cover" />
            <span className="hidden text-sm font-semibold tracking-tight sm:inline">SymptomAI</span>
          </a>

          <nav className="hidden items-center gap-5 lg:flex">
            <a href="#features" className="text-sm text-blue-700 transition hover:text-blue-900 dark:text-slate-200 dark:hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-blue-700 transition hover:text-blue-900 dark:text-slate-200 dark:hover:text-white">
              How it works
            </a>
            <a href="#testimonials" className="text-sm text-blue-700 transition hover:text-blue-900 dark:text-slate-200 dark:hover:text-white">
              Testimonials
            </a>
          </nav>

          <div className="hidden items-center gap-1.5 lg:flex">
            <ThemeToggle />
            <Button
              onClick={() => router.push(isAuthenticated ? "/dashboard" : "/login")}
              variant="ghost"
              className="h-9 rounded-full px-3"
            >
              {isAuthenticated ? "Dashboard" : "Log in"}
            </Button>
            <Button onClick={goToApp} className="h-9 rounded-full px-4">
              {isAuthenticated ? "Open app" : "Get started"}
            </Button>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="mr-1 rounded-full p-2 text-blue-700 hover:bg-blue-50 dark:text-slate-100 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="glass mx-auto mt-2 max-w-3xl animate-fade-in rounded-3xl px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm">
              <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it works</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonials</a>
              <div className="mt-1 flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => router.push(isAuthenticated ? "/dashboard" : "/login")}
                  className="h-10 flex-1 rounded-full"
                >
                  {isAuthenticated ? "Dashboard" : "Log in"}
                </Button>
                <Button onClick={goToApp} className="h-10 flex-1 rounded-full">
                  {isAuthenticated ? "Open app" : "Get started"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 pt-10 sm:gap-12 sm:px-6 sm:pb-16 sm:pt-16 lg:grid-cols-2 lg:pt-24">
          <div className="glass animate-fade-up rounded-3xl p-6 sm:p-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Health guidance, clearly explained</p>
            <h1 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-blue-900 sm:text-5xl dark:text-white">
              Your AI health companion
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-600 dark:text-neutral-300">
              Describe your symptoms and get a structured read: possible conditions, a confidence score, and what to do next. This is guidance, not a diagnosis.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={goToApp} className="h-11 px-5">
                Start free analysis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="h-11 px-5"
              >
                See how it works
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-blue-600 dark:text-neutral-400">
              <span className="inline-flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                No account required to try
              </span>
              <span className="inline-flex items-center gap-2">
                <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                Private on this device
              </span>
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
            <img
              src="/chat-preview.jpg"
              alt="SymptomAI asking a follow-up and explaining a likely viral illness"
              className="mx-auto w-full max-w-md rounded-[2rem] shadow-[0_24px_60px_rgba(37,99,235,0.18)] ring-1 ring-white/70"
            />
          </div>
        </section>

        <section className="pb-8 pt-4">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 xl:hidden">
            {stats.map((stat) => renderStat(stat, "w-full"))}
          </div>
          <div className="hidden overflow-hidden xl:block">
            {[stats.slice(0, 2), stats.slice(2)].map((row, rowIndex) => (
              <div
                key={rowIndex}
                className={`mx-auto flex w-max gap-4 ${rowIndex === 0 ? "drift-left" : "drift-right mt-4"}`}
              >
                {row.map((stat) => renderStat(stat, "w-[min(30rem,34vw)]"))}
              </div>
            ))}
          </div>
        </section>

        <section id="features">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Features</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl text-blue-900 dark:text-white">What you get from a check</h2>
              <p className="mt-3 text-base leading-relaxed text-blue-600 dark:text-neutral-300">
                A short conversation, then a result you can actually use.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="glass animate-fade-up overflow-hidden rounded-3xl p-0"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <img src={feature.image} alt="" className="h-36 w-full object-cover" />
                  <div className="flex items-start gap-4 p-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                      <feature.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-medium">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-blue-600 dark:text-neutral-300">{feature.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-white/40 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">How it works</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl text-blue-900 dark:text-white">Three steps, then a clear answer</h2>
            </div>
            <ol className="relative mt-12 grid gap-8 lg:grid-cols-3">
              <div className="absolute left-0 right-0 top-5 hidden h-px bg-white/70 lg:block dark:bg-white/15" />
              {steps.map((step) => (
                <li key={step.step} className="relative">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                      {step.step}
                    </span>
                    <step.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-600 dark:text-neutral-300">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="testimonials" className="border-t border-white/40 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Testimonials</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl text-blue-900 dark:text-white">What people say</h2>
              </div>
              <div className="flex gap-0.5 text-blue-600 dark:text-blue-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.map((item) => (
                <figure
                  key={item.name}
                  className="glass flex flex-col rounded-3xl p-6"
                >
                  <blockquote className="flex-1 text-sm leading-6 text-blue-800 dark:text-neutral-100">
                    “{item.content}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/60 pt-5 dark:border-white/10">
                    <img src={item.image} alt="" className="h-11 w-11 rounded-full object-cover" />
                    <span>
                      <span className="block text-sm font-medium">{item.name}</span>
                      <span className="block text-xs text-blue-500 dark:text-neutral-400">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/40 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Team</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl text-blue-900 dark:text-white">The people behind SymptomAI</h2>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <article key={member.name} className="glass rounded-3xl p-6 transition duration-300 hover:-translate-y-1">
                  <img src={member.image} alt="" className="h-16 w-16 rounded-full object-cover" />
                  <h3 className="mt-4 text-base font-medium">{member.name}</h3>
                  <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">{member.role}</p>
                  <p className="mt-3 text-sm text-blue-500 dark:text-neutral-400">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/40 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-blue-600/80 px-8 py-10 text-white shadow-lg backdrop-blur-xl sm:px-12 md:flex-row md:items-center dark:bg-slate-900/60 dark:text-slate-100 dark:ring-1 dark:ring-white/10">
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Ready when you are</h2>
                <p className="mt-3 text-base text-blue-50 dark:text-neutral-300">
                  Start a check in a few sentences. If something feels urgent, contact emergency services instead.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button onClick={goToApp} className="h-11 bg-white px-5 text-blue-700 hover:bg-blue-50 dark:bg-blue-500 dark:text-white dark:hover:bg-blue-400">
                  Get started free
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/login")}
                  className="h-11 border-white/40 bg-transparent px-5 text-white hover:bg-white/10 dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-neutral-800"
                >
                  Sign in
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="glass border-x-0 border-b-0">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/assistant.jpg" alt="" className="h-9 w-9 rounded-xl object-cover ring-2 ring-white/80" />
              <span className="text-base font-semibold">SymptomAI</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-blue-600 dark:text-neutral-400">
              A symptom assistant for educational use. It does not replace a clinician.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium">Product</h3>
            <ul className="mt-4 space-y-2 text-sm text-blue-600 dark:text-neutral-400">
              <li><a href="#features" className="hover:text-blue-800 dark:hover:text-white">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-blue-800 dark:hover:text-white">How it works</a></li>
              <li><a href="#testimonials" className="hover:text-blue-800 dark:hover:text-white">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-blue-600 dark:text-neutral-400">
              <li><a href="#top" className="hover:text-blue-800 dark:hover:text-white">About</a></li>
              <li><a href="#top" className="hover:text-blue-800 dark:hover:text-white">Privacy</a></li>
              <li><a href="#top" className="hover:text-blue-800 dark:hover:text-white">Terms</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-blue-600 dark:text-neutral-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <a href="mailto:support@symptomai.com" className="min-w-0 break-words hover:text-blue-800 dark:hover:text-white">support@symptomai.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <a href="tel:+250788123456" className="hover:text-blue-800 dark:hover:text-white">+250 788 123 456</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Kigali, Rwanda</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/50 dark:border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-blue-500 dark:text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} SymptomAI. Educational use only.</p>
            <p>Not for emergencies. Call local emergency services if you need urgent help.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
