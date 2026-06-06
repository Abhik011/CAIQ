"use client";

import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Search,
  Plus,
  Sparkles,
  AlertTriangle,
  Clock3,
  CheckCircle2,
  FileText,
} from "lucide-react";

export default function ClientsPage() {
  const router = useRouter();

  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/clients`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setClients(response.data);
    } catch (error) {
      console.error("Fetch Clients Error", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const query = search.toLowerCase();

      return (
        client.companyName
          ?.toLowerCase()
          .includes(query) ||
        client.panNumber
          ?.toLowerCase()
          .includes(query) ||
        client.gstNumber
          ?.toLowerCase()
          .includes(query) ||
        client.contactPerson
          ?.toLowerCase()
          .includes(query)
      );
    });
  }, [clients, search]);

  const gstStats = [
    {
      title: "GST Due",
      value: "145",
      change: "18 Due Today",
      icon: AlertTriangle,
    },
    {
      title: "GST Not Started",
      value: "38",
      change: "Awaiting Documents",
      icon: FileText,
    },
    {
      title: "GST In Process",
      value: "76",
      change: "Assigned To Team",
      icon: Clock3,
    },
    {
      title: "GST Filed",
      value: "89",
      change: "Completed",
      icon: CheckCircle2,
    },
  ];

  const incomeTaxStats = [
    {
      title: "IT Due",
      value: "132",
      change: "22 Due This Month",
      icon: AlertTriangle,
    },
    {
      title: "IT Not Started",
      value: "42",
      change: "Awaiting Documents",
      icon: FileText,
    },
    {
      title: "IT In Process",
      value: "58",
      change: "Assigned To Team",
      icon: Clock3,
    },
    {
      title: "IT Filed",
      value: "74",
      change: "Completed",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-semibold text-slate-900">
            Clients
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage all client relationships,
            registrations and compliance services.
          </p>
        </div>

        <button
          onClick={() =>
            router.push(
              "/screens/clients/new"
            )
          }
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          <Plus size={16} />
          Add Client
        </button>

      </div>

      {/* GST KPI */}

      <div>

        <h3 className="mb-3 text-lg font-semibold">
          GST
        </h3>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          {gstStats.map((item) => {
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

                  <span className="text-xs text-emerald-600">
                    {item.change}
                  </span>

                </div>

                <p className="mt-4 text-xs text-slate-500">
                  {item.title}
                </p>

                <h3 className="mt-1 text-2xl font-semibold">
                  {item.value}
                </h3>

              </div>
            );
          })}

        </div>

      </div>

      {/* Income Tax KPI */}

      <div>

        <h3 className="mb-3 text-lg font-semibold">
          Income Tax
        </h3>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          {incomeTaxStats.map((item) => {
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

                  <span className="text-xs text-emerald-600">
                    {item.change}
                  </span>

                </div>

                <p className="mt-4 text-xs text-slate-500">
                  {item.title}
                </p>

                <h3 className="mt-1 text-2xl font-semibold">
                  {item.value}
                </h3>

              </div>
            );
          })}

        </div>

      </div>

      {/* Search */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-4">

        <div className="relative">

          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search client, PAN, GSTIN..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-400"
          />

        </div>

      </div>

      {/* Clients Table */}

      <div className="overflow-hidden rounded-2xl border border-[#ECECEC] bg-white">

        <div className="border-b border-[#ECECEC] px-5 py-4">

          <h2 className="font-semibold">
            Client Directory
          </h2>

        </div>

        {loading ? (
          <div className="p-10 text-center">
            Loading clients...
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-slate-50">

                <tr>
                  <th className="px-5 py-3 text-left text-xs">
                    Code
                  </th>

                  <th className="px-5 py-3 text-left text-xs">
                    Company
                  </th>

                  <th className="px-5 py-3 text-left text-xs">
                    Contact Person
                  </th>

                  <th className="px-5 py-3 text-left text-xs">
                    Phone
                  </th>

                  <th className="px-5 py-3 text-left text-xs">
                    PAN
                  </th>

                  <th className="px-5 py-3 text-left text-xs">
                    GSTIN
                  </th>

                  <th className="px-5 py-3 text-left text-xs">
                    Status
                  </th>
                </tr>

              </thead>

              <tbody>

                {filteredClients.map(
                  (client) => (
                    <tr
                      key={client.id}
                      onClick={() =>
                        router.push(
                          `/screens/clients/${client.id}`
                        )
                      }
                      className="
    border-t
    cursor-pointer
    hover:bg-violet-50
    transition
  "
                    >
                      <td className="px-5 py-4 text-sm">
                        {client.clientCode}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium">
                        {client.companyName}
                      </td>

                      <td className="px-5 py-4 text-sm">
                        {client.contactPerson}
                      </td>

                      <td className="px-5 py-4 text-sm">
                        {client.phone}
                      </td>

                      <td className="px-5 py-4 text-sm">
                        {client.panNumber}
                      </td>

                      <td className="px-5 py-4 text-sm">
                        {client.gstNumber}
                      </td>

                      <td className="px-5 py-4 text-sm">

                        <span
                          className={`rounded-full px-3 py-1 text-sm font-medium ${client.status ===
                              "ACTIVE"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                            }`}
                        >
                          {client.status}
                        </span>

                      </td>
                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* AI Insights */}

      <div className="rounded-2xl border border-violet-200 bg-white p-5">

        <div className="flex items-center gap-2">

          <Sparkles className="h-4 w-4 text-violet-600" />

          <h3 className="font-semibold">
            AI Client Insights
          </h3>

        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">

          <div className="rounded-xl bg-violet-50 p-4">
            12 clients eligible for CFO Services
          </div>

          <div className="rounded-xl bg-violet-50 p-4">
            7 GST clients have upcoming deadlines
          </div>

          <div className="rounded-xl bg-violet-50 p-4">
            3 clients have overdue payments
          </div>

        </div>

      </div>

    </div>
  );
}