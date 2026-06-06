"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Shield,
  Zap,
  Brain,
  Clock,
  Users,
  Sparkles,
} from "lucide-react";

import DashboardPreview from "@/app/components/dashboard/dashboard-preview";
import CountUp from "./components/ui/count-up";
import { useAuth } from "./providers/auth-context";

export default function Home() {
  const { user } = useAuth();

  const isAuthenticated = !!user;

  return (
    <div className="w-full">
      {/* Navbar */}
  <nav className="sticky top-0 z-50 border-b border-[#ECECEC] bg-white/80 backdrop-blur-sm">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
        <Sparkles className="h-4 w-4 text-white" />
      </div>
      <span className="font-semibold text-slate-900">CAIQ</span>
    </div>

    <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  href="/screens/dashboard"
                  className="rounded-xl bg-violet-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
                >
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/screens/auth/login"
                  className="rounded-xl border border-slate-200 px-6 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Login
                </Link>

                <Link
                  href="/screens/auth/register"
                  className="rounded-xl bg-violet-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
  </div>
</nav>

      {/* Hero Section with Gradient */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Hero Orange Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="
      absolute
      bottom-[-220px]
      left-1/2
      -translate-x-1/2
      h-[700px]
      w-[1800px]
      rounded-[100%]
      bg-gradient-to-t
      from-orange-500
      via-orange-300
      to-orange-100
      opacity-60
      blur-[120px]
    "
          />

          <div
            className="
      absolute
      bottom-[-120px]
      left-1/2
      -translate-x-1/2
      h-[450px]
      w-[1400px]
      rounded-[100%]
      bg-gradient-to-t
      from-amber-400
      via-orange-200
      to-transparent
      opacity-70
      blur-[80px]
    "
          />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-start px-8 pt-28">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <span className="rounded-full bg-violet-100 px-4 py-1.5 text-xs font-medium text-violet-700">
                ✨ AI-Powered CA Operating System
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Run Your Entire
              <span className="bg-gradient-to-r from-violet-600 to-violet-400 bg-clip-text text-transparent">
                {" "}CA Firm on AI
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Client Management, Compliance, Audit,
              Revenue Intelligence and AI Copilot — all in one operating system.
            </p>

            <div className="flex items-center justify-center gap-4 pt-4">
              <Link
                href="/screens/dashboard"
                className="rounded-xl bg-violet-600 px-8 py-3 text-sm font-medium text-white transition hover:bg-violet-700 flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>

              <button className="rounded-xl border border-[#ECECEC] px-8 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-300 hover:bg-slate-50">
                Watch Demo
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
              <span><CountUp value={500} />+ CA Firms</span>
              <span><CountUp value={25000} />+Compliance Filings</span>
              <span><CountUp value={120} />Cr+ Revenue Managed</span>
              <span>99.8% Filing Accuracy</span>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8 opacity-70 pb-10">
            <span>Trusted by Top CA Firms</span>
            <span>GST Experts</span>
            <span>Audit Practices</span>
            <span>Tax Consultants</span>
            <span>Virtual CFO Teams</span>
          </div>

          {/* Main Dashboard Window */}
          <div
            className="
    relative
    mx-auto
    max-w-[1100px]
    overflow-hidden
    rounded-[32px]
    border
    border-white/70
    bg-white/95
    shadow-[0_40px_120px_rgba(0,0,0,0.12)]
    backdrop-blur-xl 
  "
          >

            {/* Browser Header */}
            <div className="flex h-12 items-center border-b border-slate-100 px-5">

              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <div className="ml-4 rounded-lg bg-slate-100 px-3 py-1 text-[11px] text-slate-500">
                app.caiq.ai/dashboard
              </div>

              <div className="ml-auto rounded-full bg-violet-50 px-3 py-1 text-[11px] font-medium text-violet-600">
                Live Preview
              </div>

            </div>

            {/* Dashboard Preview */}
            <div
              className="
      relative
      h-[560px]
      overflow-hidden
      bg-white
    "
            >

              <div className="flex justify-center pt-4">
                <div
                  className="
      w-[1350px]
      origin-top
      scale-[1.00]
    "
                >
                  <DashboardPreview />
                </div>
              </div>

            </div>

            {/* Bottom Fade */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />

          </div>


        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Choose CAIQ?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Built specifically for CA firms to streamline operations and drive growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-6 hover:border-violet-200 transition">
              <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                AI-Powered Insights
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Get intelligent recommendations for compliance risks, upsell opportunities, and
                revenue optimization using advanced AI analysis.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-6 hover:border-violet-200 transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Complete Automation
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Automate GST reminders, payment follow-ups, compliance alerts, and client
                communications via WhatsApp.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-6 hover:border-violet-200 transition">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Compliance Always On
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Never miss a deadline. Real-time compliance monitoring tracks GST, TDS, ROC, and
                Income Tax obligations across all clients.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-6 hover:border-violet-200 transition">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Revenue Intelligence
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Track revenue, profitability, and growth with AI-powered analytics. Identify
                upsell opportunities and optimize pricing.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-6 hover:border-violet-200 transition">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Time Savings
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reduce manual work by 70%. Save 20+ hours per week on compliance tracking,
                document collection, and data entry.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-6 hover:border-violet-200 transition">
              <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Client Portal
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Clients can upload documents, view compliance status, and communicate directly
                with your team in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing/Plans Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Plans for Every Firm
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Choose the plan that fits your practice size and needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Starter Plan */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-8">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Starter</h3>
              <p className="text-slate-600 text-sm mb-6">Perfect for solo practitioners</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">₹9,999</span>
                <span className="text-slate-600 text-sm">/month</span>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  Up to 10 clients
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  GST & IT compliance tracking
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  Basic AI insights
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-slate-400" />
                  </div>
                  WhatsApp automation
                </li>
              </ul>

              <button className="w-full rounded-xl border border-[#ECECEC] py-2.5 text-sm font-medium text-slate-900 transition hover:bg-slate-50">
                Get Started
              </button>
            </div>

            {/* Professional Plan */}
            <div className="rounded-2xl border-2 border-violet-600 bg-white p-8 relative">
              <div className="absolute -top-3 left-6 bg-gradient-to-r from-violet-600 to-violet-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Popular
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-2">Professional</h3>
              <p className="text-slate-600 text-sm mb-6">For growing CA firms</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">₹24,999</span>
                <span className="text-slate-600 text-sm">/month</span>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  Up to 50 clients
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  All compliance types
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  Advanced AI insights
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  WhatsApp automation
                </li>
              </ul>

              <button className="w-full rounded-xl bg-violet-600 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700">
                Get Started
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="rounded-2xl border border-[#ECECEC] bg-white p-8">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Enterprise</h3>
              <p className="text-slate-600 text-sm mb-6">For large firms & networks</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">Custom</span>
                <span className="text-slate-600 text-sm">/month</span>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  Unlimited clients
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  Custom integrations
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  Dedicated support
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  On-premise option
                </li>
              </ul>

              <button className="w-full rounded-xl border border-[#ECECEC] py-2.5 text-sm font-medium text-slate-900 transition hover:bg-slate-50">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-violet-600 to-violet-700">
        <div className="max-w-4xl mx-auto px-8 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Transform Your CA Practice?
          </h2>

          <p className="text-lg text-violet-100">
            Join 500+ CA firms using CAIQ to automate compliance and grow revenue
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <Link
              href="/screens/dashboard"
              className="rounded-xl bg-white px-8 py-3 text-sm font-medium text-violet-600 transition hover:bg-violet-50"
            >
              Start Free Trial
            </Link>

            <button className="rounded-xl border border-white/30 px-8 py-3 text-sm font-medium text-white transition hover:bg-white/10">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#ECECEC]">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>
                <span className="font-semibold text-slate-900">CAIQ</span>
              </div>
              <p className="text-sm text-slate-600">
                AI-powered CA operating system for modern practices
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">Features</a></li>
                <li><a href="#" className="hover:text-slate-900">Pricing</a></li>
                <li><a href="#" className="hover:text-slate-900">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">About</a></li>
                <li><a href="#" className="hover:text-slate-900">Blog</a></li>
                <li><a href="#" className="hover:text-slate-900">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">Privacy</a></li>
                <li><a href="#" className="hover:text-slate-900">Terms</a></li>
                <li><a href="#" className="hover:text-slate-900">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#ECECEC] pt-8 text-center text-sm text-slate-600">
            <p>&copy; 2026 CAIQ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}