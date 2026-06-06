import {
  AlertTriangle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const complianceStats = [
  {
    title: "GST Compliance",
    value: "96%",
    color: "text-emerald-600",
  },
  {
    title: "TDS Compliance",
    value: "91%",
    color: "text-violet-600",
  },
  {
    title: "ROC Compliance",
    value: "88%",
    color: "text-amber-600",
  },
  {
    title: "ITR Compliance",
    value: "94%",
    color: "text-blue-600",
  },
];
const governmentRules = [
  {
    client: "ABC Pvt Ltd",
    law: "GST Act",
    rule: "GSTR-3B filed before due date",
    status: "Compliant",
    remark: "No issues detected",
  },
  {
    client: "XYZ Industries",
    law: "Income Tax Act",
    rule: "Advance Tax Payment",
    status: "Violation",
    remark: "Advance tax not paid",
  },
  {
    client: "Ocean Exports",
    law: "Companies Act",
    rule: "ROC Annual Filing",
    status: "Warning",
    remark: "Due in 3 days",
  },
  {
    client: "PQR Enterprises",
    law: "TDS Rules",
    rule: "TDS Return Filing",
    status: "Violation",
    remark: "Late filing detected",
  },
];
const filings = [
  {
    client: "ABC Pvt Ltd",
    filing: "GSTR-3B",
    due: "Tomorrow",
    status: "Urgent",
  },
  {
    client: "XYZ Industries",
    filing: "TDS Return",
    due: "Today",
    status: "Critical",
  },
  {
    client: "Ocean Exports",
    filing: "ROC Filing",
    due: "3 Days",
    status: "Pending",
  },
  {
    client: "PQR Enterprises",
    filing: "Income Tax Return",
    due: "5 Days",
    status: "Pending",
  },
];

export default function CompliancePage() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
            Compliance Operations
          </p>

          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Compliance Command Center
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor deadlines, risks, filings and AI compliance insights.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
          <Sparkles size={16} />
          AI Compliance Review
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {complianceStats.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#ECECEC] bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <ShieldCheck className="h-4 w-4 text-violet-600" />

              <ArrowUpRight
                size={12}
                className="text-emerald-600"
              />
            </div>

            <p className="mt-4 text-xs text-slate-500">
              {item.title}
            </p>

            <h3
              className={`mt-1 text-2xl font-semibold ${item.color}`}
            >
              {item.value}
            </h3>
          </div>
        ))}
      </div>

      {/* Risk + Deadlines */}
      <div className="grid gap-6 xl:grid-cols-2">

        {/* Upcoming Deadlines */}
        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-violet-600" />
            <h3 className="font-semibold text-slate-900">
              Upcoming Deadlines
            </h3>
          </div>

          <div className="mt-5 space-y-3">
            <DeadlineCard
              title="GST Filing"
              client="ABC Pvt Ltd"
              due="Tomorrow"
            />

            <DeadlineCard
              title="TDS Return"
              client="XYZ Industries"
              due="Today"
            />

            <DeadlineCard
              title="ROC Filing"
              client="Ocean Exports"
              due="3 Days"
            />
          </div>
        </div>

        {/* AI Risk Detection */}
        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-500" />
            <h3 className="font-semibold text-slate-900">
              AI Risk Detection
            </h3>
          </div>

          <div className="mt-5 space-y-3">

            <RiskCard
              title="GST Mismatch"
              company="ABC Pvt Ltd"
              amount="₹42,000 Exposure"
            />

            <RiskCard
              title="Late TDS Filing"
              company="XYZ Industries"
              amount="Due in 2 Days"
            />

            <RiskCard
              title="Missing Documents"
              company="Ocean Exports"
              amount="12 Documents Missing"
            />

          </div>
        </div>

      </div>

      {/* Filing Queue */}
      <div className="rounded-2xl border border-[#ECECEC] bg-white overflow-hidden">

        <div className="border-b border-[#ECECEC] px-5 py-4">
          <div className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-violet-600" />
            <h3 className="font-semibold text-slate-900">
              Filing Queue
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#FAFAFA]">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Client
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Filing
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Due
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {filings.map((item) => (
                <tr
                  key={item.client}
                  className="border-t border-[#ECECEC]"
                >
                  <td className="px-5 py-4 text-sm font-medium text-slate-900">
                    {item.client}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.filing}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.due}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <div className="flex items-center justify-between">

          <div>
            <h3 className="font-semibold text-slate-900">
              Government Rule Compliance Engine
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              AI compares filing data with government regulations and detects violations automatically.
            </p>
          </div>

          <div className="rounded-xl bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Rules Updated Today
          </div>

        </div>

        <div className="mt-6 overflow-x-auto">

          <table className="w-full">

            <thead className="bg-[#FAFAFA]">

              <tr>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Client
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Law
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Rule
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Status
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  AI Remark
                </th>
              </tr>

            </thead>

            <tbody>

              {governmentRules.map((item) => (

                <tr
                  key={item.client + item.rule}
                  className="border-t border-[#ECECEC]"
                >

                  <td className="px-5 py-4 text-sm font-medium text-slate-900">
                    {item.client}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.law}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.rule}
                  </td>

                  <td className="px-5 py-4">

                    {item.status === "Compliant" && (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                        Compliant
                      </span>
                    )}

                    {item.status === "Warning" && (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                        Warning
                      </span>
                    )}

                    {item.status === "Violation" && (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                        Violation
                      </span>
                    )}

                  </td>

                  <td className="px-5 py-4 text-xs text-slate-600">
                    {item.remark}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <div className="flex items-center gap-2">

          <AlertTriangle className="h-4 w-4 text-red-500" />

          <h3 className="font-semibold text-slate-900">
            AI Compliance Alerts
          </h3>

        </div>

        <div className="mt-5 space-y-3">

          <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">

            <p className="text-xs font-medium text-red-700">
              GST Mismatch Detected
            </p>

            <p className="mt-1 text-xs text-slate-700">
              Sales reported in GSTR-1 do not match GSTR-3B.
            </p>

          </div>

          <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">

            <p className="text-xs font-medium text-amber-700">
              ROC Filing Approaching
            </p>

            <p className="mt-1 text-xs text-slate-700">
              Annual return due in 3 days.
            </p>

          </div>

          <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">

            <p className="text-xs font-medium text-red-700">
              Advance Tax Missing
            </p>

            <p className="mt-1 text-xs text-slate-700">
              Required payment not found in system records.
            </p>

          </div>

        </div>

      </div>

      {/* AI Suggestions */}
      <div className="rounded-2xl border border-violet-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-600" />

          <h3 className="font-semibold text-slate-900">
            AI Recommendations
          </h3>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          <SuggestionCard
            text="File GST returns for 8 clients"
          />

          <SuggestionCard
            text="Send reminders to 12 clients"
          />

          <SuggestionCard
            text="Review 3 high-risk cases"
          />

          <SuggestionCard
            text="Generate monthly compliance report"
          />

        </div>
      </div>

    </div>
  );
}

function DeadlineCard({
  title,
  client,
  due,
}: {
  title: string;
  client: string;
  due: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <h4 className="text-sm font-medium text-slate-900">
        {title}
      </h4>

      <p className="mt-1 text-xs text-slate-500">
        {client}
      </p>

      <p className="mt-2 text-xs font-medium text-amber-600">
        Due: {due}
      </p>
    </div>
  );
}

function RiskCard({
  title,
  company,
  amount,
}: {
  title: string;
  company: string;
  amount: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <h4 className="text-sm font-medium text-slate-900">
        {title}
      </h4>

      <p className="mt-1 text-xs text-slate-600">
        {company}
      </p>

      <p className="mt-2 text-xs font-medium text-red-600">
        {amount}
      </p>
    </div>
  );
}

function SuggestionCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-violet-50 p-3">
      <div className="flex items-start gap-2">
        <CheckCircle2
          size={16}
          className="mt-0.5 text-violet-600 flex-shrink-0"
        />

        <p className="text-xs font-medium text-slate-700">
          {text}
        </p>
      </div>
    </div>
  );
}