"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Building2,
  Phone,
  Mail,
  MapPin,
  FileText,
  Receipt,
  AlertTriangle,
  Users,
  Sparkles,
  IndianRupee,
  Calendar,
} from "lucide-react";

export default function ClientProfilePage() {
  const params = useParams();

  const [client, setClient] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadClient();
  }, []);

  const loadClient = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/clients/${params.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setClient(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10">
        Loading Client...
      </div>
    );
  }

  const stats = [
    {
      title: "GST Filed",
      value: "24",
      color:
        "bg-emerald-50 text-emerald-700",
    },
    {
      title: "GST Due",
      value: "2",
      color:
        "bg-amber-50 text-amber-700",
    },
    {
      title: "IT Filed",
      value: "6",
      color:
        "bg-emerald-50 text-emerald-700",
    },
    {
      title: "IT Due",
      value: "1",
      color:
        "bg-red-50 text-red-700",
    },
    {
      title: "Documents",
      value: "84",
      color:
        "bg-blue-50 text-blue-700",
    },
    {
      title: "Notices",
      value: "0",
      color:
        "bg-violet-50 text-violet-700",
    },
    {
      title: "Invoices",
      value: "12",
      color:
        "bg-slate-50 text-slate-700",
    },
    {
      title: "Outstanding",
      value: "₹48K",
      color:
        "bg-orange-50 text-orange-700",
    },
  ];

  return (
    <div className="space-y-5">

      {/* Header */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-6">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-2xl font-bold text-slate-900">
              {client.companyName}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              {client.clientCode}
            </p>

          </div>

          <span
            className={`rounded-full px-4 py-2 text-xs font-semibold ${client.status === "ACTIVE"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
              }`}
          >
            {client.status}
          </span>

        </div>

      </div>

      {/* KPI */}

      <div className="grid gap-3 md:grid-cols-4 xl:grid-cols-8">

        {stats.map((item) => (
        <div
  key={item.title}
  className="rounded-xl border border-[#ECECEC] bg-white p-4"
>
  <p className="text-center text-[11px] text-slate-500">
    {item.title}
  </p>

  <div
    className={`mt-3 flex h-12 items-center justify-center rounded-lg ${item.color}`}
  >
    <span className="text-lg font-bold">
      {item.value}
    </span>
  </div>
</div>
        ))}

      </div>

      {/* Company + Contact */}

      <div className="grid gap-5 lg:grid-cols-2">

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="mb-4 flex items-center gap-2">

            <Building2 size={18} />

            <h3 className="text-sm font-semibold">
              Company Information
            </h3>

          </div>

          <div className="space-y-3 text-sm  ">

            <Info
              label="Company"
              value={client.companyName}
            />

            <Info
              label="PAN"
              value={client.panNumber}
            />

            <Info
              label="GSTIN"
              value={client.gstNumber}
            />

            <Info
              label="Client Code"
              value={client.clientCode}
            />

            <Info
              label="Status"
              value={client.status}
            />

          </div>

        </div>

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="mb-4 flex items-center gap-2">

            <Users size={18} />

            <h3 className="text-sm font-semibold">
              Contact Information
            </h3>

          </div>

          <div className="space-y-3 text-sm">

            <Info
              label="Contact Person"
              value={client.contactPerson}
            />

            <Info
              label="Phone"
              value={client.phone}
            />

            <Info
              label="Email"
              value={client.email}
            />

          </div>

        </div>

      </div>

      {/* GST + Income Tax */}

      <div className="grid gap-5 lg:grid-cols-2">

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="mb-4 flex items-center gap-2">

            <Receipt size={18} />

            <h3 className="text-sm font-semibold">
              GST Compliance
            </h3>

          </div>

          <div className="space-y-3 text-sm">

            <Info
              label="GSTR-1 Filed"
              value="24"
            />

            <Info
              label="GSTR-3B Filed"
              value="24"
            />

            <Info
              label="Pending Returns"
              value="2"
            />

            <Info
              label="Next Due Date"
              value="20 Jun 2026"
            />

          </div>

        </div>

        <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

          <div className="mb-4 flex items-center gap-2">

            <FileText size={18} />

            <h3 className="text-sm font-semibold">
              Income Tax
            </h3>

          </div>

          <div className="space-y-3 text-sm">

            <Info
              label="ITR Type"
              value="ITR-3"
            />

            <Info
              label="Last Filed"
              value="AY 2025-26"
            />

            <Info
              label="Pending Filing"
              value="1"
            />

            <Info
              label="Next Due Date"
              value="31 Jul 2026"
            />

          </div>

        </div>

      </div>

      {/* Documents */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <h3 className="mb-4 text-sm font-semibold">
          Documents
        </h3>

        <div className="grid gap-3 md:grid-cols-3">

          {[
            "PAN Card",
            "GST Certificate",
            "MOA",
            "AOA",
            "Bank Statement",
            "Audit Report",
          ].map((doc) => (
            <div
              key={doc}
              className="rounded-xl bg-slate-50 p-4"
            >
              <p className="text-sm font-medium">
                {doc}
              </p>

              <span className="mt-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
                Uploaded
              </span>

            </div>
          ))}

        </div>

      </div>

      {/* Billing */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <div className="mb-4 flex items-center gap-2">

          <IndianRupee size={18} />

          <h3 className="text-sm font-semibold">
            Billing Summary
          </h3>

        </div>

        <div className="grid gap-4 md:grid-cols-4">

          <BillingCard
            title="Revenue"
            value="₹4,50,000"
          />

          <BillingCard
            title="Invoices"
            value="12"
          />

          <BillingCard
            title="Paid"
            value="₹4,02,000"
          />

          <BillingCard
            title="Outstanding"
            value="₹48,000"
          />

        </div>

      </div>

      {/* Notices */}

      <div className="rounded-2xl border border-[#ECECEC] bg-white p-5">

        <div className="mb-4 flex items-center gap-2">

          <AlertTriangle size={18} />

          <h3 className="text-sm font-semibold">
            Notices
          </h3>

        </div>

        <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
          No active notices found.
        </div>

      </div>

      {/* AI */}

      <div className="rounded-2xl border border-violet-200 bg-white p-5">

        <div className="mb-4 flex items-center gap-2">

          <Sparkles className="h-4 w-4 text-violet-600" />

          <h3 className="font-semibold">
            AI Insights
          </h3>

        </div>

        <div className="grid gap-3 md:grid-cols-3">

          <div className="rounded-xl bg-violet-50 p-4 text-sm">
            GST return due within 14 days.
          </div>

          <div className="rounded-xl bg-violet-50 p-4 text-sm">
            Eligible for CFO advisory services.
          </div>

          <div className="rounded-xl bg-violet-50 p-4 text-sm">
            Outstanding invoice ₹48,000.
          </div>

        </div>

      </div>

    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <div className="flex justify-between border-b border-[#ECECEC] pb-2">

      <span className="text-slate-500 text-s">
        {label}
      </span>

      <span className=" text-slate-900 text-s">
        {value || "-"}
      </span>

    </div>
  );
}

function BillingCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">

      <p className="text-xs text-slate-500">
        {title}
      </p>

      <h3 className="mt-2 text-lg font-bold">
        {value}
      </h3>

    </div>
  );
}