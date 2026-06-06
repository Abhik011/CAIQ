"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  ShieldCheck,
  FileText,
  SearchCheck,
  BellRing,
  IndianRupee,
  Users,
  Sparkles,
  Workflow,
  Settings,
} from "lucide-react";

const navigation = [
  {
    title: "Dashboard",
    href: "/screens/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Clients",
    href: "/screens/clients",
    icon: Building2,
  },
  {
    title: "Compliance",
    href: "/screens/compliance",
    icon: ShieldCheck,
  },
  {
    title: "Documents",
    href: "/screens/documents",
    icon: FileText,
  },
  {
    title: "Audit Hub",
    href: "/screens/audit",
    icon: SearchCheck,
  },
  {
    title: "Tax Notices",
    href: "/screens/notices",
    icon: BellRing,
  },
  {
    title: "Revenue",
    href: "/screens/revenue",
    icon: IndianRupee,
  },
  {
    title: "Team",
    href: "/screens/team",
    icon: Users,
  },
  {
    title: "Automation",
    href: "/screens/automation",
    icon: Workflow,
  },
  {
    title: "AI Copilot",
    href: "/screens/copilot",
    icon: Sparkles,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-[240px] border-r border-[#ECECEC] bg-[#F7F7F5]">

      <div className="flex h-full flex-col">

        {/* Logo */}

        <div className="flex h-16 items-center border-b border-[#ECECEC] px-5">

          <div className="flex items-center gap-3">

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100">
              <Sparkles className="h-4 w-4 text-violet-600" />
            </div>

            <div>
              <h1 className="text-sm font-semibold text-slate-900">
                CAIQ
              </h1>

              <p className="text-[11px] text-slate-500">
                Executive OS
              </p>
            </div>

          </div>

        </div>

        {/* Navigation */}

        <div className="flex-1 overflow-y-auto px-3 py-4">

          <div className="mb-3 px-3">

            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Navigation
            </p>

          </div>

          <nav className="space-y-1">

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all ${
                    active
                      ? "bg-white text-violet-700 shadow-sm"
                      : "text-slate-600 hover:bg-white"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      active
                        ? "text-violet-600"
                        : "text-slate-500"
                    }`}
                  />

                  <span className="text-sm font-medium">
                    {item.title}
                  </span>
                </Link>
              );
            })}

          </nav>

          {/* AI Card */}

          <div className="mt-6 rounded-2xl border border-[#ECECEC] bg-white p-4">

            <div className="flex items-center gap-2">

              <div className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-[11px] font-medium text-slate-500">
                AI ACTIVE
              </span>

            </div>

            <p className="mt-3 text-sm font-medium text-slate-900">
              3 compliance risks require review.
            </p>

            <Link
              href="/copilot"
              className="mt-4 flex items-center justify-center rounded-xl bg-violet-600 py-2 text-xs font-medium text-white transition hover:bg-violet-700"
            >
              Open Copilot
            </Link>

          </div>

        </div>

        {/* Bottom User */}

        <div className="border-t border-[#ECECEC] p-3">

          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-white"
          >

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100">
              <span className="text-xs font-semibold text-violet-700">
                AK
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-900">
                Abhijeet
              </p>

              <p className="text-[11px] text-slate-500">
                Managing Partner
              </p>
            </div>

            <Settings className="ml-auto h-4 w-4 text-slate-400" />

          </Link>

        </div>

      </div>

    </aside>
  );
}