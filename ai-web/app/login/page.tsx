"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, ArrowRight, Eye, EyeOff, Sparkles, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthLayout from "@/components/AuthLayout";
import { FormField } from "@/components/FormField";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const validateInput = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    if (!validateInput(username)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setError(errorData.message || "Invalid email or password. Please try again.");
        setIsLoading(false);
        return;
      }

      const data = await res.json();
      const userId = username.toLowerCase();
      
      // Store authentication info and user data
      localStorage.setItem("authToken", "loggedin");
      localStorage.setItem("userId", userId);
      
      // Store user info for profile display
      if (data.user) {
        localStorage.setItem("userInfo", JSON.stringify(data.user));
      } else {
        localStorage.setItem("userInfo", JSON.stringify({
          username: username,
          email: username
        }));
      }
      
      // Initialize conversations if not exists
      if (!localStorage.getItem(`conversations_${userId}`)) {
        localStorage.setItem(`conversations_${userId}`, JSON.stringify([]));
      }

      router.push("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      setError("Something went wrong. Please try again later.");
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back to Your"
      highlight="Health Journey"
      description="Sign in to access your personalized health insights, track your symptoms, and get AI-powered recommendations."
      highlights={[
        { icon: Sparkles, title: "AI-Powered Analysis", detail: "Get instant health insights" },
        { icon: Shield, title: "100% Secure", detail: "Your data is protected" },
        { icon: Heart, title: "24/7 Available", detail: "Always here to help" },
      ]}
      cardTitle="Sign In"
      cardSubtitle="Welcome back! Please enter your details."
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormField
          label="Email Address"
          icon={Mail}
          type="email"
          required
          placeholder="you@example.com"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <FormField
          label="Password"
          icon={Lock}
          type={showPassword ? "text" : "password"}
          required
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          trailing={
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
              {showPassword ? <EyeOff className="h-5 w-5 text-theme-muted" /> : <Eye className="h-5 w-5 text-theme-muted" />}
            </button>
          }
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input type="checkbox" className="rounded border-theme text-blue-400 focus:ring-blue-500" />
            <span className="ml-2 text-sm text-theme-secondary">Remember me</span>
          </label>
          <a href="#" className="text-sm font-medium text-blue-400">
            Forgot password?
          </a>
        </div>
        <Button type="submit" disabled={isLoading} className="h-12 w-full text-base disabled:cursor-not-allowed disabled:opacity-50">
          {isLoading ? "Signing in..." : (
            <span className="flex items-center justify-center gap-2">
              Sign In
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
          <span className="bg-theme-card px-4 text-theme-muted">New to SymptomAI?</span>
        </div>
      </div>
      <p className="text-center text-theme-secondary">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-semibold text-blue-400">
          Create an account
        </Link>
      </p>
      <div className="mt-6 text-center">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-theme-muted hover:text-theme-secondary">
          ← Back to home
        </Link>
      </div>
    </AuthLayout>
  );
}

