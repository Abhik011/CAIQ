import {
  Sparkles,
  Send,
  FileText,
  ShieldCheck,
  BellRing,
  IndianRupee,
  Search,
  Bot,
  ArrowRight,
} from "lucide-react";

const prompts = [
  "Show pending GST filings",
  "Generate monthly compliance report",
  "Find high risk audit clients",
  "Show outstanding collections",
  "Draft GST notice response",
  "Find CFO service opportunities",
];

export default function CopilotPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="space-y-8">

        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-sm font-medium text-violet-600">
              AI Assistant
            </p>

            <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
              CAIQ Copilot
            </h1>

            <p className="mt-3 max-w-2xl text-slate-600">
              Ask anything about compliance, audits,
              notices, documents, clients or revenue.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-200 bg-violet-50 px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />

              <span className="text-sm font-medium text-violet-700">
                AI Connected to Firm Database
              </span>
            </div>
          </div>

        </div>

        {/* Main Chat */}

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          {/* Top */}

          <div className="border-b border-slate-200 p-6">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100">
                <Sparkles className="h-6 w-6 text-violet-600" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  CAIQ AI Copilot
                </h2>

                <p className="text-sm text-slate-500">
                  Compliance • Audit • Revenue • Tax Intelligence
                </p>
              </div>

            </div>

          </div>

          {/* Messages */}

          <div className="space-y-6 p-8">

            {/* User Message */}

            <div className="flex justify-end">

              <div className="max-w-2xl rounded-3xl bg-violet-600 px-6 py-4 text-white shadow-sm">
                Show clients with pending GST filings.
              </div>

            </div>

            {/* AI Response */}

            <div className="max-w-4xl rounded-3xl border border-slate-200 bg-slate-50 p-6">

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                  <Bot className="h-5 w-5 text-violet-600" />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    CAIQ Assistant
                  </h4>

                  <p className="text-xs text-slate-500">
                    Generated 3 seconds ago
                  </p>
                </div>

              </div>

              <p className="leading-7 text-slate-700">
                I found <strong>18 clients</strong> with pending GST
                filings. Three clients require immediate action due
                to upcoming filing deadlines.
              </p>

              <div className="mt-5 space-y-3">

                <ClientResult
                  name="ABC Pvt Ltd"
                  status="Due Tomorrow"
                />

                <ClientResult
                  name="XYZ Industries"
                  status="Due Today"
                />

                <ClientResult
                  name="Ocean Exports"
                  status="Due In 2 Days"
                />

              </div>

            </div>

          </div>

          {/* Input */}

          <div className="border-t border-slate-200 p-6">

            <div className="flex gap-3">

              <div className="relative flex-1">

                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  placeholder="Ask CAIQ anything..."
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-violet-300"
                />

              </div>

              <button className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-white transition hover:bg-violet-700">
                <Send size={18} />
              </button>

            </div>

          </div>

        </div>

        {/* Suggested Prompts */}

        <div>

          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Suggested Prompts
          </h2>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

            {prompts.map((prompt) => (
              <button
                key={prompt}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:border-violet-200 hover:bg-violet-50"
              >
                <p className="font-medium text-slate-900">
                  {prompt}
                </p>

                <ArrowRight className="mt-4 h-4 w-4 text-slate-400 transition group-hover:text-violet-600" />
              </button>
            ))}

          </div>

        </div>

        {/* AI Actions */}

        <div>

          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Quick AI Actions
          </h2>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            <ActionCard
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Compliance Report"
              description="Generate compliance summary"
            />

            <ActionCard
              icon={<BellRing className="h-5 w-5" />}
              title="Notice Draft"
              description="Draft AI tax responses"
            />

            <ActionCard
              icon={<FileText className="h-5 w-5" />}
              title="Audit Summary"
              description="Create audit insights"
            />

            <ActionCard
              icon={<IndianRupee className="h-5 w-5" />}
              title="Revenue Forecast"
              description="Predict next month revenue"
            />

          </div>

        </div>

      </div>
    </div>
  );
}

function ClientResult({
  name,
  status,
}: {
  name: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
      <span className="font-medium text-slate-900">
        {name}
      </span>

      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
        {status}
      </span>
    </div>
  );
}

function ActionCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <button className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:border-violet-200 hover:shadow-md">

      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
        {icon}
      </div>

      <h3 className="mt-4 font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>

    </button>
  );
}