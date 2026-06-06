"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  ArrowLeft,
  Save,
} from "lucide-react";

export default function NewClientPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    panNumber: "",
    gstNumber: "",
    tanNumber: "",
    constitution: "",
    address: "",
    status: "ACTIVE",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token =
        localStorage.getItem(
          "token"
        );

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/clients`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "Client created successfully"
      );

      router.push(
        "/screens/clients"
      );
    } catch (error: any) {
      console.error(error);

      alert(
        error?.response?.data
          ?.message ||
          "Failed to create client"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <button
            onClick={() =>
              router.back()
            }
            className="mb-3 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <h1 className="text-3xl font-semibold text-slate-900">
            New Client
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Add a new client to
            your CAIQ system.
          </p>

        </div>

      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* Company Information */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6">

          <h2 className="mb-5 text-lg font-semibold">
            Company Information
          </h2>

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Company Name *
              </label>

              <div className="relative">

                <Building2 className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  name="companyName"
                  value={
                    form.companyName
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
                  placeholder="ABC Pvt Ltd"
                />

              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Contact Person *
              </label>

              <div className="relative">

                <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  name="contactPerson"
                  value={
                    form.contactPerson
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
                  placeholder="John Doe"
                />

              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email
              </label>

              <div className="relative">

                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={
                    handleChange
                  }
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
                  placeholder="contact@company.com"
                />

              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Mobile Number
              </label>

              <div className="relative">

                <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                <input
                  name="phone"
                  value={form.phone}
                  onChange={
                    handleChange
                  }
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
                  placeholder="+91 9876543210"
                />

              </div>
            </div>

          </div>

        </div>

        {/* Tax Information */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6">

          <h2 className="mb-5 text-lg font-semibold">
            Tax Information
          </h2>

          <div className="grid gap-5 md:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-medium">
                PAN Number
              </label>

              <input
                name="panNumber"
                value={
                  form.panNumber
                }
                onChange={
                  handleChange
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                placeholder="ABCDE1234F"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                GST Number
              </label>

              <input
                name="gstNumber"
                value={
                  form.gstNumber
                }
                onChange={
                  handleChange
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                placeholder="27ABCDE1234F1Z5"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                TAN Number
              </label>

              <input
                name="tanNumber"
                value={
                  form.tanNumber
                }
                onChange={
                  handleChange
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

          </div>

        </div>

        {/* Business Details */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6">

          <h2 className="mb-5 text-lg font-semibold">
            Business Details
          </h2>

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Constitution
              </label>

              <select
                name="constitution"
                value={
                  form.constitution
                }
                onChange={
                  handleChange
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
              >
                <option value="">
                  Select
                </option>
                <option value="PROPRIETORSHIP">
                  Proprietorship
                </option>
                <option value="PARTNERSHIP">
                  Partnership
                </option>
                <option value="LLP">
                  LLP
                </option>
                <option value="PRIVATE_LIMITED">
                  Private Limited
                </option>
                <option value="PUBLIC_LIMITED">
                  Public Limited
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={
                  handleChange
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
              >
                <option value="ACTIVE">
                  Active
                </option>
                <option value="PENDING">
                  Pending
                </option>
                <option value="INACTIVE">
                  Inactive
                </option>
              </select>
            </div>

          </div>

          <div className="mt-5">

            <label className="mb-2 block text-sm font-medium">
              Address
            </label>

            <div className="relative">

              <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

              <textarea
                rows={4}
                name="address"
                value={form.address}
                onChange={
                  handleChange
                }
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
                placeholder="Client address..."
              />

            </div>

          </div>

        </div>

        {/* Actions */}

        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={() =>
              router.back()
            }
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
          >
            <Save size={16} />

            {loading
              ? "Creating..."
              : "Create Client"}
          </button>

        </div>

      </form>

    </div>
  );
}