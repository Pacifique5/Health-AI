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
      title: "Symptom analysis",
      description:
        "Describe what you feel in plain language. The assistant matches it against 41 conditions and 131 tracked symptoms.",
    },
    {
      icon: Stethoscope,
      title: "Treatment guidance",
      description:
        "See likely next steps, common medications, and which specialist is the right person to consult.",
    },
    {
      icon: HeartPulse,
      title: "Confidence you can read",
      description:
        "Every result includes a confidence score so you know how strongly the evidence supports the suggestion.",
    },
    {
      icon: Shield,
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
    <div className="min-h-screen bg-white text-blue-500 dark:bg-blue-800 dark:text-white">
      <header className="sticky top-0 z-50 border-b border-blue-50 bg-white/95 backdrop-blur dark:border-blue-800 dark:bg-blue-800/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-400">
              <Bot className="h-5 w-5" />
            </span>
            <span className="text-base font-medium tracking-tight">SymptomAI</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-blue-400 hover:text-blue-400 dark:text-blue-100">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-blue-400 hover:text-blue-400 dark:text-blue-100">
              How it works
            </a>
            <a href="#testimonials" className="text-sm text-blue-400 hover:text-blue-400 dark:text-blue-100">
              Testimonials
            </a>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Button
              onClick={() => router.push(isAuthenticated ? "/dashboard" : "/login")}
              variant="outline"
              className="h-9 rounded-lg border-blue-50 bg-white px-4 text-sm text-blue-500 hover:bg-blue-50 dark:border-blue-700 dark:bg-transparent dark:text-white"
            >
              {isAuthenticated ? "Dashboard" : "Log in"}
            </Button>
            <Button onClick={goToApp} className="h-9 rounded-lg border border-blue-100 bg-blue-50 px-4 text-sm text-blue-500 hover:bg-white">
              {isAuthenticated ? "Open app" : "Get started"}
            </Button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-blue-500 hover:bg-blue-50 md:hidden dark:text-white dark:hover:bg-blue-900"
            aria-label="Open menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-blue-50 px-6 py-4 md:hidden dark:border-blue-800">
            <div className="flex flex-col gap-3 text-sm">
              <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it works</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonials</a>
              <Button onClick={goToApp} className="mt-2 h-10 rounded-lg border border-blue-100 bg-blue-50 text-blue-500 hover:bg-white">
                {isAuthenticated ? "Open app" : "Get started"}
              </Button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 text-center">
          <p className="text-sm font-medium text-blue-400">Health guidance, clearly explained</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">
            Your AI health companion
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-blue-400 dark:text-blue-100">
            Describe your symptoms and get a structured read: possible conditions, a confidence score, and what to do next. This is guidance, not a diagnosis.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button onClick={goToApp} className="h-11 rounded-lg border border-blue-100 bg-blue-50 px-5 text-sm font-medium text-blue-500 hover:bg-white">
              Start free analysis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              className="h-11 rounded-lg border-blue-50 bg-white px-5 text-sm text-blue-500 hover:bg-blue-50 dark:border-blue-700 dark:bg-transparent dark:text-white"
            >
              See how it works
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-blue-400 dark:text-blue-100">
            <span className="inline-flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-blue-400" />
              No account required to try
            </span>
            <span className="inline-flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-400" />
              Private on this device
            </span>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-blue-50 bg-white dark:border-blue-800 dark:bg-blue-900 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-6 py-8 ${index > 0 ? "border-blue-50 dark:border-blue-800" : ""} ${
                  index % 2 === 1 ? "border-l" : ""
                } ${index >= 2 ? "border-t md:border-t-0" : ""} ${index >= 1 ? "md:border-l" : ""}`}
              >
                <stat.icon className="h-5 w-5 text-blue-400" />
                <p className="mt-4 text-3xl font-medium tracking-tight">{stat.number}</p>
                <p className="mt-1 text-sm text-blue-400 dark:text-blue-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="border-t border-blue-50 dark:border-blue-800">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-400">Features</p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight">What you get from a check</h2>
              <p className="mt-3 text-base leading-relaxed text-blue-400 dark:text-blue-100">
                A short conversation, then a result you can actually use.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-blue-50 bg-white p-6 dark:border-blue-800 dark:bg-blue-900"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-400 dark:bg-blue-800">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-400 dark:text-blue-100">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-blue-50 dark:border-blue-800">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-400">How it works</p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight">Three steps, then a clear answer</h2>
            </div>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((step) => (
                <li
                  key={step.step}
                  className="rounded-2xl border border-blue-50 bg-white p-6 dark:border-blue-800 dark:bg-blue-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-400">{step.step}</span>
                    <step.icon className="h-5 w-5 text-blue-400" />
                  </div>
                  <h3 className="mt-6 text-lg font-medium">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-400 dark:text-blue-100">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="testimonials" className="border-t border-blue-50 dark:border-blue-800">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-400">Testimonials</p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight">What people say</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <figure
                  key={item.name}
                  className="flex flex-col rounded-2xl border border-blue-50 bg-white p-6 dark:border-blue-800 dark:bg-blue-900"
                >
                  <div className="flex gap-0.5 text-blue-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-6 text-blue-500 dark:text-blue-50">
                    “{item.content}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-blue-50 pt-5 dark:border-blue-800">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-xs font-medium text-blue-400 dark:bg-blue-800 dark:text-white">
                      {item.avatar}
                    </span>
                    <span>
                      <span className="block text-sm font-medium">{item.name}</span>
                      <span className="block text-xs text-blue-400 dark:text-blue-200">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-blue-50 dark:border-blue-800">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-400">Team</p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight">The people behind SymptomAI</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <article
                  key={member.name}
                  className="rounded-2xl border border-blue-50 bg-white p-6 dark:border-blue-800 dark:bg-blue-900"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-medium text-blue-400">
                    {member.avatar}
                  </span>
                  <h3 className="mt-4 text-base font-medium">{member.name}</h3>
                  <p className="mt-1 text-sm text-blue-400 dark:text-blue-200">{member.role}</p>
                  <p className="mt-3 text-sm text-blue-400 dark:text-blue-100">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-blue-50 dark:border-blue-800">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="rounded-2xl border border-blue-50 bg-white px-8 py-12 text-center dark:border-blue-800 dark:bg-blue-900 sm:px-16">
              <h2 className="text-3xl font-medium tracking-tight">Ready when you are</h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-blue-400 dark:text-blue-100">
                Start a check in a few sentences. If something feels urgent, contact emergency services instead.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button onClick={goToApp} className="h-11 rounded-lg border border-blue-100 bg-blue-50 px-5 text-sm text-blue-500 hover:bg-white">
                  Get started free
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/login")}
                  className="h-11 rounded-lg border-blue-50 bg-white px-5 text-sm text-blue-500 hover:bg-blue-50 dark:border-blue-700 dark:bg-transparent dark:text-white"
                >
                  Sign in
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-blue-50 bg-white dark:border-blue-800 dark:bg-blue-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-400">
                <Bot className="h-5 w-5" />
              </span>
              <span className="text-base font-medium">SymptomAI</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-blue-400 dark:text-blue-100">
              A symptom assistant for educational use. It does not replace a clinician.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium">Product</h3>
            <ul className="mt-4 space-y-2 text-sm text-blue-400 dark:text-blue-100">
              <li><a href="#features" className="hover:text-blue-400">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-blue-400">How it works</a></li>
              <li><a href="#testimonials" className="hover:text-blue-400">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-blue-400 dark:text-blue-100">
              <li><a href="#" className="hover:text-blue-400">About</a></li>
              <li><a href="#" className="hover:text-blue-400">Privacy</a></li>
              <li><a href="#" className="hover:text-blue-400">Terms</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-blue-400 dark:text-blue-100">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <a href="mailto:support@symptomai.com" className="hover:text-blue-400">support@symptomai.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <a href="tel:+250788123456" className="hover:text-blue-400">+250 788 123 456</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>Kigali, Rwanda</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-50 dark:border-blue-800">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-blue-400 dark:text-blue-200 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} SymptomAI. Educational use only.</p>
            <p>Not for emergencies. Call local emergency services if you need urgent help.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
