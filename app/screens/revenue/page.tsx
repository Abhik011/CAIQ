import {
  IndianRupee,
  TrendingUp,
  Users,
  Wallet,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const metrics = [
  {
    title: "Monthly Revenue",
    value: "₹14.2L",
    growth: "+18%",
    icon: IndianRupee,
  },
  {
    title: "Annual Revenue",
    value: "₹1.7Cr",
    growth: "+24%",
    icon: TrendingUp,
  },
  {
    title: "Average Client Value",
    value: "₹9,800",
    growth: "+12%",
    icon: Users,
  },
  {
    title: "Net Profit",
    value: "₹8.4L",
    growth: "+15%",
    icon: Wallet,
  },
];

export default function RevenuePage() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
            Revenue Intelligence
          </p>

          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Revenue Command Center
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor revenue, profitability,
            collections and growth opportunities.
          </p>
        </div>

        <button className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
          Export Report
        </button>
      </div>

      {/* KPI */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((item) => {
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
                  {item.growth}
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

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-2">

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">
          <h3 className="font-semibold text-slate-900">
            Revenue Trend
          </h3>

          <div className="mt-6 flex h-[280px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
            Revenue Chart
          </div>
        </div>

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">
          <h3 className="font-semibold text-slate-900">
            Revenue Forecast
          </h3>

          <div className="mt-6">
            <p className="text-xs text-slate-500">
              Predicted next month revenue
            </p>

            <h2 className="mt-3 text-4xl font-bold text-violet-600">
              ₹18.4L
            </h2>
          </div>
        </div>

      </div>

      {/* Clients + Collections */}
      <div className="grid gap-6 xl:grid-cols-2">

        <div className="rounded-2xl border border-[#ECECEC] bg-white overflow-hidden">
          <div className="border-b border-[#ECECEC] px-5 py-4">
            <h3 className="font-semibold text-slate-900">
              Top Clients
            </h3>
          </div>

          <div className="p-5 space-y-3">

            <ClientRow
              name="ABC Pvt Ltd"
              value="₹1.2L"
            />

            <ClientRow
              name="Ocean Exports"
              value="₹95K"
            />

            <ClientRow
              name="XYZ Industries"
              value="₹82K"
            />

          </div>
        </div>

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <h3 className="font-semibold text-slate-900">
              Outstanding Collections
            </h3>
          </div>

          <div className="mt-6">
            <p className="text-xs text-slate-500">
              Across 24 clients
            </p>

            <h2 className="mt-2 text-4xl font-bold text-amber-600">
              ₹12.8L
            </h2>
          </div>
        </div>

      </div>

      {/* AI Revenue Opportunities */}

      <div className="rounded-2xl border border-violet-200 bg-white p-5">

        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-600" />

          <h3 className="font-semibold text-slate-900">
            AI Revenue Opportunities
          </h3>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">

          <OpportunityCard
            title="Virtual CFO Services"
            revenue="₹4.8L"
          />

          <OpportunityCard
            title="GST Advisory"
            revenue="₹2.2L"
          />

          <OpportunityCard
            title="Tax Planning"
            revenue="₹1.7L"
          />

          <OpportunityCard
            title="Internal Audit"
            revenue="₹3.1L"
          />

        </div>

      </div>

    </div>
  );
}

function ClientRow({
  name,
  value,
}: {
  name: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4">
      <span className="text-sm font-medium text-slate-900">
        {name}
      </span>

      <span className="text-sm font-semibold text-violet-600">
        {value}
      </span>
    </div>
  );
}

function OpportunityCard({
  title,
  revenue,
}: {
  title: string;
  revenue: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-violet-50 p-4">
      <h4 className="text-sm font-medium text-slate-900">
        {title}
      </h4>

      <p className="mt-2 text-xs text-violet-700">
        Potential Revenue: {revenue}
      </p>
    </div>
  );
}