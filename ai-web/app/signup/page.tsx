"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthLayout from "@/components/AuthLayout";
import { FormField } from "@/components/FormField";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    if (!username || !email || !password) {
      setError("All fields are required");
      setIsLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
    if (!usernameRegex.test(username)) {
      setError("Username must be at least 3 characters and contain only letters, numbers, and underscores");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (!agreedToTerms) {
      setError("Please agree to the terms and conditions");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setError(errorData.message || "Signup failed. Please try again.");
        setIsLoading(false);
        return;
      }

      const userId = email.toLowerCase();
      localStorage.removeItem(`conversations_${userId}`);
      localStorage.setItem(`conversations_${userId}`, JSON.stringify([]));

      router.push("/login?signup=success");
    } catch (err) {
      console.error("Signup failed:", err);
      setError("Something went wrong. Please try again later.");
      setIsLoading(false);
    }
  };

  const passwordStrength = (pass: string) => {
    if (pass.length === 0) return { strength: 0, label: "", color: "" };
    if (pass.length < 6) return { strength: 1, label: "Weak", color: "bg-blue-300" };
    if (pass.length < 10) return { strength: 2, label: "Medium", color: "bg-blue-500" };
    return { strength: 3, label: "Strong", color: "bg-blue-700" };
  };

  const strength = passwordStrength(password);

  return (
    <AuthLayout
      title="Start Your Journey to"
      highlight="Better Health"
      description="Join thousands of users who trust SymptomAI for personalized health insights, AI-powered symptom analysis, and 24/7 health support."
      highlights={[
        { icon: CheckCircle, title: "Free to use", detail: "No credit card required" },
        { icon: CheckCircle, title: "Instant access", detail: "Start using immediately after signup" },
        { icon: CheckCircle, title: "Privacy first", detail: "Your health data stays private" },
      ]}
      cardTitle="Create Account"
      cardSubtitle="Start your health journey today"
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormField
          label="Username"
          icon={User}
          type="text"
          required
          placeholder="johndoe"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          hint="At least 3 characters, letters, numbers, and underscores only"
        />
        <FormField
          label="Email Address"
          icon={Mail}
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div>
          <FormField
            label="Password"
            icon={Lock}
            type={showPassword ? "text" : "password"}
            required
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            trailing={
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
                {showPassword ? <EyeOff className="h-5 w-5 text-theme-muted" /> : <Eye className="h-5 w-5 text-theme-muted" />}
              </button>
            }
          />
          {password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-blue-200">
                <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: `${(strength.strength / 3) * 100}%` }} />
              </div>
              <span className="text-xs font-medium text-blue-400">{strength.label}</span>
            </div>
          )}
        </div>
        <FormField
          label="Confirm Password"
          icon={Lock}
          type={showConfirmPassword ? "text" : "password"}
          required
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          trailing={
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} aria-label="Toggle confirm password visibility">
              {showConfirmPassword ? <EyeOff className="h-5 w-5 text-theme-muted" /> : <Eye className="h-5 w-5 text-theme-muted" />}
            </button>
          }
        />
        <div className="flex items-start">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-1 rounded border-blue-300 text-blue-400 focus:ring-blue-500"
          />
          <label className="ml-2 text-sm text-blue-400">
            I agree to the Terms of Service and Privacy Policy
          </label>
        </div>
        <Button type="submit" disabled={isLoading} className="h-12 w-full text-base disabled:cursor-not-allowed disabled:opacity-50">
          {isLoading ? "Creating account..." : (
            <span className="flex items-center justify-center gap-2">
              Create Account
              <ArrowRight className="h-5 w-5" />
            </span>
          )}
        </Button>
      </form>
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-theme" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-theme-card px-4 text-theme-muted">Already have an account?</span>
        </div>
      </div>
      <div className="text-center">
        <Link href="/login" className="font-semibold text-blue-400">
          Sign in instead
        </Link>
      </div>
      <div className="mt-6 text-center">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-theme-muted hover:text-theme-secondary">
          ← Back to home
        </Link>
      </div>
    </AuthLayout>
  );
}
