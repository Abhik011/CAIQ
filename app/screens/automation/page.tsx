import {
  Bot,
  Calendar,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Send,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

const automations = [
  {
    name: "GST Filing Reminder",
    trigger: "7 Days Before Due Date",
    status: "Active",
  },
  {
    name: "Payment Collection",
    trigger: "Invoice Overdue",
    status: "Running",
  },
  {
    name: "Audit Document Request",
    trigger: "Audit Created",
    status: "Active",
  },
  {
    name: "Tax Notice Follow-up",
    trigger: "Notice Uploaded",
    status: "Draft",
  },
];

const messages = [
  {
    client: "ABC Pvt Ltd",
    message: "GST Reminder",
    status: "Delivered",
  },
  {
    client: "XYZ Industries",
    message: "Payment Follow-up",
    status: "Replied",
  },
  {
    client: "Ocean Exports",
    message: "Audit Documents Request",
    status: "Read",
  },
  {
    client: "Global Manufacturing",
    message: "Compliance Alert",
    status: "Delivered",
  },
];

export default function AutomationPage() {
  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
            WhatsApp Automation
          </p>

          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Automation Center
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Automate GST reminders, payment follow-ups,
            audit requests, compliance notifications and
            client communication with AI.
          </p>
        </div>

        <button className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
          Create Automation
        </button>

      </div>

      {/* KPI Cards */}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Active Automations"
          value="24"
          icon={<Workflow className="h-4 w-4" />}
        />

        <StatCard
          title="Messages Sent"
          value="4,281"
          icon={<Send className="h-4 w-4" />}
        />

        <StatCard
          title="Replies Received"
          value="1,842"
          icon={<MessageCircle className="h-4 w-4" />}
        />

        <StatCard
          title="Success Rate"
          value="78%"
          icon={<TrendingUp className="h-4 w-4" />}
        />

      </div>

      {/* AI Campaign Builder */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <div className="flex items-center gap-2">

          <div className="rounded-xl bg-violet-50 p-2.5">
            <Sparkles className="h-4 w-4 text-violet-600" />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              AI Campaign Builder
            </h2>

            <p className="text-xs text-slate-500">
              Generate campaigns using AI
            </p>
          </div>

        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          <SelectBox
            label="Campaign Type"
            value="GST Reminder"
          />

          <SelectBox
            label="Audience"
            value="All Clients"
          />

          <SelectBox
            label="Schedule"
            value="Tomorrow 10:00 AM"
          />

          <button className="flex h-12 items-center justify-center rounded-xl bg-violet-600 text-sm font-medium text-white transition hover:bg-violet-700">
            Generate AI Message
          </button>

        </div>

      </div>

      {/* Workflow + AI Message */}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* Workflow */}

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="flex items-center gap-2">

            <Workflow className="h-4 w-4 text-violet-600" />

            <h2 className="font-semibold text-slate-900">
              Automation Workflow
            </h2>

          </div>

          <div className="mt-6 space-y-3">

            <WorkflowStep text="GST Due Date Approaching" />

            <ArrowLine />

            <WorkflowStep text="Send WhatsApp Reminder" />

            <ArrowLine />

            <WorkflowStep text="Wait 48 Hours" />

            <ArrowLine />

            <WorkflowStep text="AI Follow-up Message" />

            <ArrowLine />

            <WorkflowStep text="Escalate To Manager" />

          </div>

        </div>

        {/* AI Generated Message */}

        <div className="rounded-2xl border border-violet-200 bg-white p-5">

          <div className="flex items-center gap-2">

            <Bot className="h-4 w-4 text-violet-600" />

            <h2 className="font-semibold text-slate-900">
              AI Generated Message
            </h2>

          </div>

          <div className="mt-5 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4">

            <p className="text-xs leading-6 text-slate-700">
              Hello ABC Pvt Ltd,
              <br />
              <br />
              Your GST filing is due in 3 days.
              <br />
              <br />
              Required Documents:
              <br />
              • Sales Register
              <br />
              • Purchase Register
              <br />
              • Bank Statement
              <br />
              <br />
              Kindly share the documents to avoid
              late filing penalties.
              <br />
              <br />
              Regards,
              <br />
              CAIQ Team
            </p>

          </div>

        </div>

      </div>

      {/* Active Automations */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white overflow-hidden">

        <div className="border-b border-[#ECECEC] px-5 py-4">

          <div className="flex items-center gap-2">

            <Zap className="h-4 w-4 text-violet-600" />

            <h2 className="font-semibold text-slate-900">
              Active Automations
            </h2>

          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-[#FAFAFA]">

              <tr>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Workflow
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Trigger
                </th>

                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {automations.map((item) => (
                <tr
                  key={item.name}
                  className="border-t border-[#ECECEC]"
                >
                  <td className="px-5 py-4 text-sm font-medium text-slate-900">
                    {item.name}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.trigger}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Recent Messages */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white overflow-hidden">

        <div className="border-b border-[#ECECEC] px-5 py-4">

          <div className="flex items-center gap-2">

            <MessageCircle className="h-4 w-4 text-violet-600" />

            <h2 className="font-semibold text-slate-900">
              Recent Messages
            </h2>

          </div>

        </div>

        <div className="p-5 space-y-3">

          {messages.map((item) => (
            <div
              key={item.client}
              className="flex items-center justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3"
            >
              <div>
                <h3 className="text-sm font-medium text-slate-900">
                  {item.client}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {item.message}
                </p>
              </div>

              <StatusBadge status={item.status} />
            </div>
          ))}

        </div>

      </div>

      {/* AI Opportunities */}

      <div className="rounded-2xl border border-violet-200 bg-white p-5">

        <div className="flex items-center gap-2">

          <Sparkles className="h-4 w-4 text-violet-600" />

          <h2 className="font-semibold text-slate-900">
            AI Recommendations
          </h2>

        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          <RecommendationCard
            title="18 Clients"
            description="Require GST reminders"
          />

          <RecommendationCard
            title="24 Invoices"
            description="Need payment follow-up"
          />

          <RecommendationCard
            title="8 Audits"
            description="Waiting for documents"
          />

          <RecommendationCard
            title="3 Notices"
            description="Need client response"
          />

        </div>

      </div>

    </div>
  );
}

/* Components */

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#ECECEC] bg-white p-4">
      <div className="flex items-center justify-between">

        <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
          {icon}
        </div>

      </div>

      <p className="mt-4 text-xs text-slate-500">
        {title}
      </p>

      <h3 className="mt-1 text-2xl font-semibold text-slate-900">
        {value}
      </h3>
    </div>
  );
}

function SelectBox({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-slate-600">
        {label}
      </label>

      <div className="flex h-10 items-center rounded-xl border border-[#ECECEC] bg-[#FAFAFA] px-3 text-xs text-slate-900">
        {value}
      </div>
    </div>
  );
}

function WorkflowStep({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-3 text-xs font-medium text-slate-900">
      {text}
    </div>
  );
}

function ArrowLine() {
  return (
    <div className="flex justify-center">
      <div className="h-5 w-px bg-slate-300" />
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: string;
}) {
  const colors = {
    Active: "bg-emerald-100 text-emerald-700",
    Running: "bg-blue-100 text-blue-700",
    Draft: "bg-slate-100 text-slate-700",
    Delivered: "bg-emerald-100 text-emerald-700",
    Replied: "bg-violet-100 text-violet-700",
    Read: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${
        colors[status as keyof typeof colors]
      }`}
    >
      {status}
    </span>
  );
}

function RecommendationCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-[#ECECEC] bg-violet-50 p-3">
      <h3 className="text-sm font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-1 text-xs text-slate-600">
        {description}
      </p>
    </div>
  );
}