import {
  AlertTriangle,
  FileText,
  FileSearch,
  Sparkles,
  Upload,
  CheckCircle2,
  Clock3,
} from "lucide-react";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
            AI Document Intelligence
          </p>

          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Document Command Center
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Upload, analyze and extract insights from client documents.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
          <Upload size={16} />
          Upload Documents
        </button>
      </div>

      {/* Upload Area */}
      <div className="rounded-2xl border-2 border-dashed border-[#ECECEC] bg-white p-8 text-center">
        <Upload className="mx-auto h-8 w-8 text-violet-600" />

        <h3 className="mt-3 text-lg font-semibold text-slate-900">
          Drop Files Here
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          GST Returns, Bank Statements, Tax Notices, Invoices
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Documents Processed"
          value="2,483"
        />

        <StatCard
          title="AI Risks Found"
          value="43"
        />

        <StatCard
          title="Missing Documents"
          value="18"
        />

        <StatCard
          title="Pending Review"
          value="27"
        />

      </div>

      {/* AI Insights */}
      <div className="grid gap-6 xl:grid-cols-2">

        <div className="rounded-2xl border border-violet-200 bg-white p-5">

          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-600" />

            <h3 className="font-semibold text-slate-900">
              AI Insights
            </h3>
          </div>

          <div className="mt-5 space-y-3">

            <InsightCard
              text="GST mismatch detected in 3 invoices."
            />

            <InsightCard
              text="Bank statement contains unexplained transactions."
            />

            <InsightCard
              text="2 ROC documents are missing."
            />

          </div>
        </div>

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-500" />

            <h3 className="font-semibold text-slate-900">
              High Risk Documents
            </h3>
          </div>

          <div className="mt-5 space-y-3">

            <RiskDoc
              name="GST-April.pdf"
              issue="Tax Difference ₹42,000"
            />

            <RiskDoc
              name="BankStatement.pdf"
              issue="Large Unusual Transfer"
            />

          </div>
        </div>

      </div>

      {/* Recent Documents */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white overflow-hidden">

        <div className="border-b border-[#ECECEC] px-5 py-4">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-violet-600" />

            <h3 className="font-semibold text-slate-900">
              Recent Documents
            </h3>
          </div>
        </div>

        <div className="p-5 space-y-3">

          <DocumentRow
            name="GST Return April.pdf"
            status="Processed"
          />

          <DocumentRow
            name="Bank Statement.pdf"
            status="Review Required"
          />

          <DocumentRow
            name="Audit Report.pdf"
            status="Processed"
          />

        </div>
      </div>

    </div>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[#ECECEC] bg-white p-4">
      <p className="text-xs text-slate-500">
        {title}
      </p>

      <h3 className="mt-2 text-2xl font-semibold text-slate-900">
        {value}
      </h3>
    </div>
  );
}

function InsightCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-violet-50 p-3">
      <p className="text-xs text-slate-700">
        {text}
      </p>
    </div>
  );
}

function RiskDoc({
  name,
  issue,
}: {
  name: string;
  issue: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <h4 className="text-sm font-medium text-slate-900">
        {name}
      </h4>

      <p className="mt-1 text-xs text-red-600">
        {issue}
      </p>
    </div>
  );
}

function DocumentRow({
  name,
  status,
}: {
  name: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <div className="flex items-center gap-3">
        <FileSearch className="h-4 w-4 text-violet-600" />

        <span className="text-sm font-medium text-slate-900">
          {name}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {status === "Processed" ? (
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        ) : (
          <Clock3 className="h-4 w-4 text-amber-600" />
        )}

        <span className="text-xs text-slate-600">
          {status}
        </span>
      </div>
    </div>
  );
}