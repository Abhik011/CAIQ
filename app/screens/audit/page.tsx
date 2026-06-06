import {
  AlertTriangle,
  FileSearch,
  SearchCheck,
  Sparkles,
  TrendingUp,
  ShieldAlert,
} from "lucide-react";

export default function AuditPage() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
            AI Audit Intelligence
          </p>

          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Audit Hub
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage audits, detect risks, identify missing
            documents and generate AI-powered working papers.
          </p>
        </div>

        <button className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
          Create Audit
        </button>
      </div>

      {/* KPI Section */}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        <KpiCard
          title="Active Audits"
          value="24"
          growth="+12%"
        />

        <KpiCard
          title="High Risk Audits"
          value="8"
          growth="+4%"
        />

        <KpiCard
          title="Missing Documents"
          value="36"
          growth="-8%"
        />

        <KpiCard
          title="Completed"
          value="145"
          growth="+22%"
        />

      </div>

      {/* Risk + Missing Docs */}

      <div className="grid gap-6 xl:grid-cols-2">

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-red-600" />

            <h2 className="font-semibold text-slate-900">
              High Risk Audits
            </h2>
          </div>

          <div className="mt-5 space-y-3">

            <RiskCard
              company="Ocean Exports Pvt Ltd"
              score="82%"
              risk="High Risk"
            />

            <RiskCard
              company="XYZ Industries"
              score="76%"
              risk="Medium Risk"
            />

            <RiskCard
              company="Global Manufacturing"
              score="71%"
              risk="Medium Risk"
            />

          </div>

        </div>

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="flex items-center gap-2">
            <FileSearch className="h-4 w-4 text-violet-600" />

            <h2 className="font-semibold text-slate-900">
              Missing Documents
            </h2>
          </div>

          <div className="mt-5 space-y-3">

            <MissingDocumentCard
              company="ABC Pvt Ltd"
              documents={[
                "Bank Statement",
                "GST Return",
                "Sales Register",
              ]}
            />

            <MissingDocumentCard
              company="PQR Industries"
              documents={[
                "Purchase Register",
                "Vendor Ledger",
              ]}
            />

          </div>

        </div>

      </div>

      {/* Audit Pipeline */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white overflow-hidden">

        <div className="border-b border-[#ECECEC] px-5 py-4">
          <div className="flex items-center gap-2">
            <SearchCheck className="h-4 w-4 text-violet-600" />

            <h2 className="font-semibold text-slate-900">
              Active Audit Pipeline
            </h2>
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
                  Audit Type
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Stage
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Progress
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Due Date
                </th>
              </tr>
            </thead>

            <tbody>

              <AuditRow
                company="ABC Pvt Ltd"
                type="Statutory Audit"
                stage="Planning"
                progress="25%"
                due="15 Jul 2026"
              />

              <AuditRow
                company="Ocean Exports"
                type="Internal Audit"
                stage="Field Work"
                progress="68%"
                due="20 Jul 2026"
              />

              <AuditRow
                company="XYZ Industries"
                type="Tax Audit"
                stage="Review"
                progress="90%"
                due="05 Jul 2026"
              />

            </tbody>

          </table>

        </div>

      </div>

      {/* AI Findings */}

      <div className="rounded-2xl border border-violet-200 bg-white p-5">

        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-600" />

          <h2 className="font-semibold text-slate-900">
            AI Findings & Anomalies
          </h2>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">

          <FindingCard
            title="Duplicate Invoice Detected"
            description="Possible duplicate purchase entry found."
          />

          <FindingCard
            title="Vendor GST Mismatch"
            description="GST records don't match uploaded invoices."
          />

          <FindingCard
            title="Round Value Pattern"
            description="Unusual round-value transactions detected."
          />

          <FindingCard
            title="Large Transaction"
            description="₹4.2L transaction requires verification."
          />

        </div>

      </div>

    </div>
  );
}

/* Components */

function KpiCard({
  title,
  value,
  growth,
}: {
  title: string;
  value: string;
  growth: string;
}) {
  return (
    <div className="rounded-2xl border border-[#ECECEC] bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {title}
        </p>

        <TrendingUp className="h-4 w-4 text-emerald-600" />
      </div>

      <h3 className="mt-3 text-2xl font-semibold text-slate-900">
        {value}
      </h3>

      <p className="mt-1 text-xs font-medium text-emerald-600">
        {growth} this month
      </p>
    </div>
  );
}

function RiskCard({
  company,
  score,
  risk,
}: {
  company: string;
  score: string;
  risk: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-900">
          {company}
        </h3>

        <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
          {risk}
        </span>
      </div>

      <div className="mt-3">
        <p className="text-xs text-slate-500">
          Risk Score
        </p>

        <h2 className="text-2xl font-bold text-red-600">
          {score}
        </h2>
      </div>
    </div>
  );
}

function MissingDocumentCard({
  company,
  documents,
}: {
  company: string;
  documents: string[];
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <h3 className="text-sm font-medium text-slate-900">
        {company}
      </h3>

      <div className="mt-3 space-y-2">
        {documents.map((doc) => (
          <div
            key={doc}
            className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700"
          >
            {doc}
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditRow({
  company,
  type,
  stage,
  progress,
  due,
}: {
  company: string;
  type: string;
  stage: string;
  progress: string;
  due: string;
}) {
  return (
    <tr className="border-t border-[#ECECEC]">
      <td className="px-5 py-4 text-sm font-medium text-slate-900">
        {company}
      </td>

      <td className="px-5 py-4 text-sm text-slate-600">
        {type}
      </td>

      <td className="px-5 py-4">
        <span className="rounded-full bg-violet-50 px-2 py-1 text-xs font-medium text-violet-700">
          {stage}
        </span>
      </td>

      <td className="px-5 py-4 text-sm text-slate-700">
        {progress}
      </td>

      <td className="px-5 py-4 text-sm text-slate-600">
        {due}
      </td>
    </tr>
  );
}

function FindingCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-violet-50 p-3">
      <AlertTriangle className="h-4 w-4 text-violet-600" />

      <h3 className="mt-2 text-sm font-medium text-slate-900">
        {title}
      </h3>

      <p className="mt-1 text-xs text-slate-600">
        {description}
      </p>
    </div>
  );
}