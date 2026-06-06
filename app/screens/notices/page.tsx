import {
  Calendar,
  FileText,
  ShieldAlert,
  Sparkles,
  Upload,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

export default function NoticesPage() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
            AI Notice Intelligence
          </p>

          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Tax Notice Analyzer
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Upload GST, Income Tax, TDS or ROC notices and receive
            AI-powered summaries, risk assessments, response drafts
            and document requirements.
          </p>
        </div>

        <button className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
          Analyze New Notice
        </button>
      </div>

      {/* Upload Area */}
      <div className="rounded-2xl border-2 border-dashed border-[#ECECEC] bg-white p-8 text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50">
          <Upload className="h-8 w-8 text-violet-600" />
        </div>

        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          Upload Tax Notice
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          PDF, scanned image, GST notice,
          Income Tax notice or demand notice.
        </p>

        <button className="mt-4 rounded-xl border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-medium text-violet-700 transition hover:bg-violet-100">
          Select File
        </button>

      </div>

      {/* AI Analysis */}
      <div className="grid gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2 rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-600" />

            <h3 className="font-semibold text-slate-900">
              AI Summary
            </h3>
          </div>

          <p className="mt-4 leading-6 text-xs text-slate-600">
            The GST department has identified a mismatch between
            reported turnover and GSTR filings for FY 2024-25.
            Preliminary analysis indicates unreported invoices
            and reconciliation differences that require review.
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-3">

            <SummaryStat
              label="Notice Type"
              value="GST Notice"
            />

            <SummaryStat
              label="Department"
              value="GST"
            />

            <SummaryStat
              label="Assessment Year"
              value="2025-26"
            />

          </div>

        </div>

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-red-600" />
            <span className="text-xs font-medium text-red-700">
              Risk Assessment
            </span>
          </div>

          <h2 className="mt-4 text-4xl font-bold text-red-600">
            82%
          </h2>

          <p className="mt-1 text-xs text-red-700">
            High Risk
          </p>

          <div className="mt-5 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
            <p className="text-xs text-slate-500">
              Estimated Exposure
            </p>

            <h3 className="mt-1 text-xl font-semibold text-slate-900">
              ₹4,20,000
            </h3>
          </div>

        </div>

      </div>

      {/* Important Dates */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-violet-600" />

          <h3 className="font-semibold text-slate-900">
            Important Dates
          </h3>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">

          <DateCard
            title="Issue Date"
            value="12 Jun 2026"
          />

          <DateCard
            title="Reply Due"
            value="30 Jun 2026"
          />

          <DateCard
            title="Days Remaining"
            value="18 Days"
          />

        </div>

      </div>

      {/* Documents + Actions */}

      <div className="grid gap-6 xl:grid-cols-2">

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <h3 className="font-semibold text-slate-900">
            Required Documents
          </h3>

          <div className="mt-5 space-y-2">

            <DocRow text="GST Returns" />
            <DocRow text="Invoice Register" />
            <DocRow text="Purchase Register" />
            <DocRow text="Bank Statements" />
            <DocRow text="Ledger Extract" />
            <DocRow text="E-Way Bills" />

          </div>

        </div>

        <div className="rounded-2xl border border-violet-200 bg-white p-5">

          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-600" />

            <h3 className="font-semibold text-slate-900">
              AI Recommended Actions
            </h3>
          </div>

          <div className="mt-5 space-y-2">

            <ActionCard text="Collect missing GST invoices." />

            <ActionCard text="Reconcile turnover with GSTR filings." />

            <ActionCard text="Prepare supporting explanation." />

            <ActionCard text="Review purchase register discrepancies." />

          </div>

        </div>

      </div>

      {/* Draft Response */}

      <div className="rounded-2xl border border-violet-200 bg-white p-5">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-violet-600" />

            <h3 className="font-semibold text-slate-900">
              AI Draft Response
            </h3>
          </div>

          <button className="rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-violet-700">
            Generate Full Reply
          </button>

        </div>

        <div className="mt-5 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4">

          <p className="leading-6 text-xs text-slate-700">
            Dear Sir/Madam,
            <br />
            <br />
            We acknowledge receipt of the notice and are
            currently reviewing the observations raised.
            Supporting documentation and reconciliations
            are being compiled and will be submitted within
            the prescribed timeline.
            <br />
            <br />
            We respectfully request that the attached
            documentation be considered while reviewing
            this matter.
          </p>

        </div>

      </div>

    </div>
  );
}

/* Components */

function SummaryStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-slate-900">
        {value}
      </p>
    </div>
  );
}

function DateCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <p className="text-xs text-slate-500">
        {title}
      </p>

      <h4 className="mt-1 text-sm font-medium text-slate-900">
        {value}
      </h4>
    </div>
  );
}

function DocRow({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3">
      <CheckCircle2 className="h-4 w-4 text-violet-600 flex-shrink-0" />

      <span className="text-sm font-medium text-slate-800">
        {text}
      </span>
    </div>
  );
}

function ActionCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-[#ECECEC] bg-violet-50 p-3">
      <AlertTriangle className="h-4 w-4 text-violet-600 mt-0.5 flex-shrink-0" />

      <p className="text-xs font-medium text-slate-800">
        {text}
      </p>
    </div>
  );
}