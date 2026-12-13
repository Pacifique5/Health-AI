import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

type Highlight = {
  icon: LucideIcon;
  title: string;
  detail: string;
};

export default function AuthLayout({
  title,
  highlight,
  description,
  highlights,
  cardTitle,
  cardSubtitle,
  error,
  children,
}: {
  title: string;
  highlight: string;
  description: string;
  highlights: Highlight[];
  cardTitle: string;
  cardSubtitle: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent p-4">
      <div className="absolute right-4 top-4 z-50">
        <ThemeToggle />
      </div>

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2">
        <div className="hidden space-y-6 lg:block">
          <Link href="/" className="inline-flex items-center gap-3">
            <img src="/assistant.jpg" alt="" className="h-12 w-12 rounded-xl object-cover ring-2 ring-white/80" />
            <span className="text-3xl font-semibold text-blue-900 dark:text-white">SymptomAI</span>
          </Link>
          <h1 className="text-4xl font-bold leading-tight text-theme-primary lg:text-5xl">
            {title}
            <span className="block text-blue-600 dark:text-blue-400">{highlight}</span>
          </h1>
          <p className="text-lg leading-relaxed text-theme-secondary">{description}</p>
          <div className="space-y-4 pt-4">
            {highlights.map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <div className="glass-strong flex h-10 w-10 items-center justify-center rounded-lg text-blue-600">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-theme-primary">{item.title}</div>
                  <div className="text-sm text-theme-secondary">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full">
          <div className="glass rounded-3xl p-8 sm:p-10">
            <Link href="/" className="mb-6 flex items-center gap-2 lg:hidden">
              <img src="/assistant.jpg" alt="" className="h-10 w-10 rounded-xl object-cover ring-2 ring-white/80" />
              <span className="text-2xl font-semibold text-blue-900 dark:text-white">SymptomAI</span>
            </Link>
            <div className="mb-8">
              <h2 className="mb-2 text-3xl font-bold text-theme-primary">{cardTitle}</h2>
              <p className="text-theme-secondary">{cardSubtitle}</p>
            </div>
            {error && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
                <p className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}
            {children}
          </div>
          <p className="mt-6 text-center text-sm text-theme-muted">Your data is secure and encrypted</p>
        </div>
      </div>
    </div>
  );
}
