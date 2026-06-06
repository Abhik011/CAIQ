import {
    AlertTriangle,
    BellRing,
    Building2,
    FileText,
    IndianRupee,
    SearchCheck,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import CountUp from "../ui/count-up";
const stats = [
    {
        title: "Active Clients",
        value: "145",
        icon: Building2,
    },
    {
        title: "GST Clients",
        value: "105",
        icon: FileText,
    },
    {
        title: "Revenue",
        value: "₹14.2L",
        icon: IndianRupee,
    },
    {
        title: "Audits",
        value: "48",
        icon: SearchCheck,
    },
];

export default function DashboardPreview() {
    return (
        <div className="h-full bg-[#FAFAFA] animate-[dashboardIn_1s_ease]">

            {/* Layout */}
            <div className="flex h-full">

                {/* Sidebar */}
                <aside className="w-[240px] border-r border-[#ECECEC] bg-white">

                    <div className="border-b border-[#ECECEC] p-3">

                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>

                            <div>
                                <h3 className="font-semibold text-slate-900">
                                    CAIQ AI
                                </h3>

                                <p className="text-xs text-slate-500">
                                    Executive Platform
                                </p>
                            </div>

                        </div>

                    </div>

                    <nav className="space-y-1 p-4">

                        {[
                            "Dashboard",
                            "Clients",
                            "Compliance",
                            "Documents",
                            "Audit Hub",
                            "Revenue",
                            "AI Copilot",
                        ].map((item, index) => (
                            <div
                                key={item}
                                className={`rounded-xl px-4 py-3 text-sm ${index === 0
                                        ? "bg-violet-50 text-violet-700"
                                        : "text-slate-600"
                                    }`}
                            >
                                {item}
                            </div>
                        ))}

                    </nav>

                </aside>

                {/* Main */}
                <div className="flex-1">

                    {/* Topbar */}

                    <div className="flex h-16 items-center justify-between border-b border-[#ECECEC] bg-white px-6">

                        <div className="h-10 w-80 rounded-xl border border-[#ECECEC] bg-slate-50" />

                        <div className="flex items-center gap-3">

                            <div className="h-9 w-9 rounded-xl border border-[#ECECEC]" />

                            <div className="h-9 w-9 rounded-xl border border-[#ECECEC]" />

                            <div className="h-9 w-9 rounded-full bg-violet-100" />

                        </div>

                    </div>

                    {/* Content */}

                    <div className="space-y-5 p-6">

                        {/* Header */}

                        <div className="flex items-center justify-between">

                            <div>
                                <h2 className="text-2xl font-semibold text-slate-900">
                                    Executive Dashboard
                                </h2>

                                <p className="text-sm text-slate-500">
                                    Real-time visibility into firm operations
                                </p>
                            </div>

                            <div className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white">
                                AI Copilot
                            </div>

                        </div>

                        {/* KPI */}

                        <div className="grid grid-cols-4 gap-4">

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

                                        </div>

                                        <p className="mt-4 text-xs text-slate-500">
                                            {item.title}
                                        </p>

                                        <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                                            <CountUp value={Number(item.value.replace(/[^\d]/g, ""))} />
                                        </h3>

                                    </div>
                                );
                            })}

                        </div>

                        {/* Analytics */}

                        <div className="grid grid-cols-[2fr_1fr] gap-5">

                            <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

                                <div className="mb-4 flex items-center justify-between">

                                    <h3 className="font-medium text-slate-900">
                                        Revenue Analytics
                                    </h3>

                                    <span className="text-xs text-emerald-600">
                                        +18%
                                    </span>

                                </div>

                                <div className="flex h-48 items-end gap-2">

                                    {[40, 65, 55, 80, 70, 95, 85].map((height) => (
                                        <div
                                            key={height}
                                            className="flex-1 rounded-t-xl bg-gradient-to-t from-violet-600 to-violet-300"
                                            style={{
                                                height: `${height}%`,
                                                animation: `growBar 1.2s ease forwards`,
                                            }}
                                        />
                                    ))}

                                </div>

                            </div>

                            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">

                                <p className="text-xs font-medium uppercase text-violet-600">
                                    AI Insights
                                </p>

                                <h2 className="mt-4 text-5xl font-bold text-slate-900">
                                    12
                                </h2>

                                <p className="mt-2 text-sm text-slate-600">
                                    Clients suitable for CFO Services
                                </p>

                                <div className="mt-4 rounded-xl bg-white p-4">

                                    <p className="text-xs text-slate-500">
                                        Potential Revenue
                                    </p>

                                    <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                                        ₹8.4L
                                    </h3>

                                </div>

                            </div>

                        </div>

                        {/* Bottom */}

                        <div className="grid grid-cols-[2fr_1fr] gap-5">

                            <div className="overflow-hidden rounded-2xl border border-[#ECECEC] bg-white">

                                <div className="border-b border-[#ECECEC] px-5 py-4">

                                    <h3 className="font-medium text-slate-900">
                                        Recent Clients
                                    </h3>

                                </div>

                                <table className="w-full">

                                    <thead className="bg-[#FAFAFA]">

                                        <tr>
                                            <th className="px-5 py-3 text-left text-xs text-slate-500">
                                                Client
                                            </th>

                                            <th className="px-5 py-3 text-left text-xs text-slate-500">
                                                Service
                                            </th>

                                            <th className="px-5 py-3 text-left text-xs text-slate-500">
                                                Status
                                            </th>
                                        </tr>

                                    </thead>

                                    <tbody>

                                        {[
                                            "ABC Pvt Ltd",
                                            "Ocean Exports",
                                            "XYZ Industries",
                                        ].map((client) => (
                                            <tr
                                                key={client}
                                                className="border-t border-[#ECECEC]"
                                            >
                                                <td className="px-5 py-4 text-sm font-medium">
                                                    {client}
                                                </td>

                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                    GST + Audit
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs text-emerald-700">
                                                        Active
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}

                                    </tbody>

                                </table>

                            </div>

                            <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

                                <div className="flex items-center gap-2">

                                    <AlertTriangle className="h-4 w-4 text-red-500" />

                                    <h3 className="font-medium text-slate-900">
                                        Risk Center
                                    </h3>

                                </div>

                                <div className="mt-4 space-y-3">

                                    <div className="rounded-xl bg-red-50 p-3">
                                        GST Mismatch Detected
                                    </div>

                                    <div className="rounded-xl bg-amber-50 p-3">
                                        TDS Due Tomorrow
                                    </div>

                                    <div className="rounded-xl bg-blue-50 p-3">
                                        Audit Pending Review
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}