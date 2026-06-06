import {
  AlertTriangle,
  ArrowUpRight,
  BellRing,
  Building2,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  FileText,
  Receipt,
  SearchCheck,
} from "lucide-react";

const stats = [
  {
    title: "Active Clients",
    value: "145",
    change: "+12%",
    icon: Building2,
  },
  {
    title: "GST Clients",
    value: "105",
    change: "72%",
    icon: FileText,
  },
    {
    title: "Total Audits",
    value: "48",
    change: "+6 This Month",
    icon: SearchCheck,
  },
  {
    title: "Audits Remaining",
    value: "14",
    change: "4 High Priority",
    icon: AlertTriangle,
  },
  {
    title: "New Registrations",
    value: "9",
    change: "+3 This Week",
    icon: Building2,
  },
  {
    title: "Income Tax Clients",
    value: "132",
    change: "91%",
    icon: Receipt,
  },
  {
    title: "Monthly Revenue",
    value: "₹14.2L",
    change: "+18%",
    icon: IndianRupee,
  },
  {
    title: "Compliance Health",
    value: "91%",
    change: "Healthy",
    icon: ShieldCheck,
  },
  {
    title: "Tax Notices",
    value: "7",
    change: "2 Critical",
    icon: BellRing,
  },
];

const clients = [
  {
    name: "ABC Pvt Ltd",
    revenue: "₹2.4L",
    status: "Active",
  },
  {
    name: "Ocean Exports",
    revenue: "₹1.8L",
    status: "Active",
  },
  {
    name: "XYZ Industries",
    revenue: "₹1.5L",
    status: "Review",
  },
  {
    name: "Global Manufacturing",
    revenue: "₹1.2L",
    status: "Active",
  },
];

const risks = [
  {
    title: "GST Mismatch",
    company: "ABC Pvt Ltd",
    status: "High",
  },
  {
    title: "Income Tax Notice",
    company: "XYZ Industries",
    status: "Critical",
  },
  {
    title: "Audit Delay",
    company: "Ocean Exports",
    status: "Medium",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">

      {/* Executive Briefing */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
              Executive Briefing
            </p>

            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              Good Morning, Abhijeet
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              3 critical compliance issues require attention today.
            </p>
          </div>

          <button className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
            Open AI Copilot
          </button>

        </div>

      </div>

      {/* KPI */}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#ECECEC] bg-white p-4"
            >
              <div className="flex items-center justify-between">

                <div className="rounded-xl bg-violet-50 p-2.5">
                  <Icon className="h-4 w-4 text-violet-600" />
                </div>

                <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                  {item.change}
                  <ArrowUpRight size={12} />
                </span>

              </div>

              <p className="mt-4 text-xs text-slate-500">
                {item.title}
              </p>

              <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                {item.value}
              </h3>

            </div>
          );
        })}

      </div>

      {/* Main Grid */}

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">

        {/* Client Portfolio */}

        <div className="rounded-2xl border border-[#ECECEC] bg-white overflow-hidden">

          <div className="border-b border-[#ECECEC] px-5 py-4">

            <h2 className="font-semibold text-slate-900">
              Client Portfolio
            </h2>

          </div>

          <table className="w-full">

            <thead className="bg-[#FAFAFA]">

              <tr>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Client
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Revenue
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {clients.map((client) => (
                <tr
                  key={client.name}
                  className="border-t border-[#ECECEC]"
                >
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {client.name}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {client.revenue}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                      {client.status}
                    </span>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

        {/* AI Insights */}

        <div className="rounded-2xl border border-violet-200 bg-white p-5">

          <div className="flex items-center gap-2">

            <Sparkles className="h-4 w-4 text-violet-600" />

            <span className="text-xs font-medium uppercase tracking-wide text-violet-600">
              AI Insights
            </span>

          </div>

          <h2 className="mt-5 text-5xl font-bold text-slate-900">
            12
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Clients suitable for Virtual CFO Services.
          </p>

          <div className="mt-5 rounded-xl bg-violet-50 p-4">

            <p className="text-xs text-slate-500">
              Potential Revenue
            </p>

            <h3 className="mt-1 text-2xl font-semibold text-slate-900">
              ₹8.4L
            </h3>

          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-4">

            <p className="text-xs text-slate-500">
              Upsell Opportunities
            </p>

            <h3 className="mt-1 text-xl font-semibold text-slate-900">
              24 Clients
            </h3>

          </div>

        </div>

      </div>

      {/* Bottom Grid */}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* Risk Center */}

        <div className="rounded-2xl border border-[#ECECEC] bg-white">

          <div className="border-b border-[#ECECEC] px-5 py-4">

            <div className="flex items-center gap-2">

              <AlertTriangle className="h-4 w-4 text-red-500" />

              <h3 className="font-semibold text-slate-900">
                Risk Center
              </h3>

            </div>

          </div>

          <div className="p-5 space-y-3">

            {risks.map((risk) => (
              <div
                key={risk.title}
                className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4"
              >
                <div className="flex items-center justify-between">

                  <div>

                    <h4 className="font-medium text-slate-900">
                      {risk.title}
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      {risk.company}
                    </p>

                  </div>

                  <span className="text-xs font-medium text-red-600">
                    {risk.status}
                  </span>

                </div>
              </div>
            ))}

          </div>

        </div>

        {/* Compliance Health */}

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="flex items-center gap-2">

            <TrendingUp className="h-4 w-4 text-violet-600" />

            <h3 className="font-semibold text-slate-900">
              Compliance Health
            </h3>

          </div>

          <div className="mt-6 space-y-5">

            <Progress title="GST" value={96} />
            <Progress title="TDS" value={91} />
            <Progress title="ROC" value={88} />
            <Progress title="Income Tax" value={94} />

          </div>

        </div>

      </div>

    </div>
  );
}

function Progress({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div>

      <div className="mb-2 flex justify-between">

        <span className="text-sm text-slate-700">
          {title}
        </span>

        <span className="text-sm text-slate-500">
          {value}%
        </span>

      </div>

      <div className="h-2 rounded-full bg-slate-200">

        <div
          className="h-2 rounded-full bg-violet-600"
          style={{ width: `${value}%` }}
        />

      </div>

    </div>
  );
}