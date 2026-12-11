"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  Shield,
  Clock,
  Bot,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Zap,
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
    { number: "41+", label: "Conditions covered", icon: Activity },
    { number: "131", label: "Symptoms tracked", icon: Zap },
    { number: "24/7", label: "Available", icon: Clock },
    { number: "100%", label: "Kept private", icon: Shield },
  ];

  const testimonials = [
    {
      name: "Dr. Kanimba Tressor",
      role: "Healthcare professional",
      content:
        "Useful for a first pass. The treatment notes and confidence score make the suggestion easier to explain to a patient.",
      avatar: "KT",
    },
    {
      name: "Prof. Muneza Peter",
      role: "Regular user",
      content:
        "I described symptoms the way I would to a friend. It pointed me toward the right kind of care instead of a long list of possibilities.",
      avatar: "MP",
    },
    {
      name: "Mr. Karekezi Rodriguez",
      role: "Medical consultant",
      content:
        "The symptom weighting is the part I trust. It does not pretend to be a diagnosis, and it says so clearly.",
      avatar: "KR",
    },
  ];

  const team = [
    { name: "Mugisha Pacifique", role: "Lead developer", avatar: "MP", bio: "Full-stack and AI" },
    { name: "Ruyange Arnold", role: "Backend engineer", avatar: "RA", bio: "Systems and data" },
    { name: "Nyumbayire Laurent", role: "Frontend developer", avatar: "NL", bio: "Interface design" },
    { name: "Mbabazi Christopher", role: "Product manager", avatar: "MC", bio: "Healthcare product" },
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

  return (
    <div className="min-h-screen bg-transparent text-blue-900 dark:text-slate-100">
      <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Bot className="h-5 w-5" />
            </span>
            <span className="text-base font-semibold tracking-tight">SymptomAI</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-blue-600 transition hover:text-blue-800 dark:text-neutral-300 dark:hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-blue-600 transition hover:text-blue-800 dark:text-neutral-300 dark:hover:text-white">
              How it works
            </a>
            <a href="#testimonials" className="text-sm text-blue-600 transition hover:text-blue-800 dark:text-neutral-300 dark:hover:text-white">
              Testimonials
            </a>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Button
              onClick={() => router.push(isAuthenticated ? "/dashboard" : "/login")}
              variant="outline"
              className="h-9 px-4"
            >
              {isAuthenticated ? "Dashboard" : "Log in"}
            </Button>
            <Button onClick={goToApp} className="h-9 px-4">
              {isAuthenticated ? "Open app" : "Get started"}
            </Button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-blue-700 hover:bg-blue-50 md:hidden dark:text-neutral-100 dark:hover:bg-neutral-800"
            aria-label="Open menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="animate-fade-in border-t border-blue-100 px-6 py-4 md:hidden dark:border-neutral-800">
            <div className="flex flex-col gap-3 text-sm">
              <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it works</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonials</a>
              <div className="mt-2 flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => router.push(isAuthenticated ? "/dashboard" : "/login")}
                  className="h-10 flex-1"
                >
                  {isAuthenticated ? "Dashboard" : "Log in"}
                </Button>
                <Button onClick={goToApp} className="h-10 flex-1">
                  {isAuthenticated ? "Open app" : "Get started"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-16 lg:grid-cols-2 lg:pt-24">
          <div className="glass animate-fade-up rounded-3xl p-8">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Health guidance, clearly explained</p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-blue-900 sm:text-5xl dark:text-white">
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

          <div className="glass animate-fade-up rounded-3xl p-5" style={{ animationDelay: "80ms" }}>
            <div className="mb-4 flex items-center gap-3">
              <img
                src="/assistant.jpg"
                alt=""
                className="h-12 w-12 animate-float rounded-2xl object-cover ring-4 ring-white/70 dark:ring-white/10"
              />
              <div>
                <p className="text-sm font-medium">SymptomAI</p>
                <p className="text-xs text-blue-600 dark:text-slate-300">Ready to listen</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-b border-white/60 pb-3 dark:border-white/10">
              <span className="text-sm font-medium">Sample check</span>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                72% match
              </span>
            </div>
            <div className="mt-4 space-y-3">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-blue-600 px-4 py-2.5 text-sm text-white">
                Fever, sore throat, and a headache since yesterday.
              </div>
              <div className="glass-strong max-w-[90%] rounded-2xl rounded-bl-md px-4 py-3 text-sm leading-6 text-blue-900 dark:text-slate-100">
                Closest match looks like a common viral illness. Rest, fluids, and see a clinician if breathing gets harder or the fever stays high.
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3 border-t border-white/60 pt-3 text-xs text-blue-600 dark:border-white/10 dark:text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              Guidance only. Not a diagnosis.
            </div>
          </div>
        </section>

        <section className="border-y border-white/50 dark:border-white/10">
          <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-6 py-8 ${index % 2 === 1 ? "border-l border-white/50 dark:border-white/10" : ""} ${
                  index >= 2 ? "border-t border-white/50 md:border-t-0 dark:border-white/10" : ""
                } ${index > 0 ? "md:border-l md:border-white/50 dark:md:border-white/10" : ""}`}
              >
                <stat.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <p className="mt-4 text-3xl font-semibold tracking-tight text-blue-900 dark:text-white">{stat.number}</p>
                <p className="mt-1 text-sm text-blue-600 dark:text-neutral-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Features</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-blue-900 dark:text-white">What you get from a check</h2>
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
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">How it works</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-blue-900 dark:text-white">Three steps, then a clear answer</h2>
            </div>
            <ol className="relative mt-12 grid gap-8 md:grid-cols-3">
              <div className="absolute left-0 right-0 top-5 hidden h-px bg-white/70 md:block dark:bg-white/15" />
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
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Testimonials</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-blue-900 dark:text-white">What people say</h2>
              </div>
              <div className="flex gap-0.5 text-blue-600 dark:text-blue-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <figure
                  key={item.name}
                  className="glass flex flex-col rounded-3xl p-6"
                >
                  <blockquote className="flex-1 text-sm leading-6 text-blue-800 dark:text-neutral-100">
                    “{item.content}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/60 pt-5 dark:border-white/10">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white">
                      {item.avatar}
                    </span>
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
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Team</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-blue-900 dark:text-white">The people behind SymptomAI</h2>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <article key={member.name} className="glass rounded-3xl p-6 transition duration-300 hover:-translate-y-1">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-medium text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                    {member.avatar}
                  </span>
                  <h3 className="mt-4 text-base font-medium">{member.name}</h3>
                  <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">{member.role}</p>
                  <p className="mt-3 text-sm text-blue-500 dark:text-neutral-400">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/40 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-blue-600/80 px-8 py-10 text-white shadow-lg backdrop-blur-xl sm:px-12 md:flex-row md:items-center dark:bg-slate-900/60 dark:text-slate-100 dark:ring-1 dark:ring-white/10">
              <div className="max-w-xl">
                <h2 className="text-3xl font-semibold tracking-tight">Ready when you are</h2>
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
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Bot className="h-5 w-5" />
              </span>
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
                <a href="mailto:support@symptomai.com" className="hover:text-blue-800 dark:hover:text-white">support@symptomai.com</a>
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
