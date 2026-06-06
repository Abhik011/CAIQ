"use client";

import { useEffect, useState } from "react";

import {
  Bell,
  Search,
  Sparkles,
  Plus,
  ChevronDown,
  LogOut,
} from "lucide-react";

import { useRouter } from "next/navigation";

import { supabase } from "../../lib/supabase";

export default function Topbar() {
  const router = useRouter();

  const [user, setUser] =
    useState<any>(null);

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      setUser(user);
    };

    loadUser();
  }, []);

  const handleLogout =
    async () => {
      await supabase.auth.signOut();

      localStorage.clear();

      router.push(
        "/screens/auth/login"
      );
    };

  const initials =
    user?.user_metadata?.name
      ?.split(" ")
      ?.map(
        (word: string) =>
          word[0]
      )
      ?.join("")
      ?.slice(0, 2)
      ?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA] pb-5">
      <div className="flex items-center justify-between">

        {/* Search */}

        <div className="relative w-[420px]">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            placeholder="Search clients, notices, documents..."
            className="
              h-10
              w-full
              rounded-xl
              border
              border-[#ECECEC]
              bg-white
              pl-11
              pr-14
              text-sm
              text-slate-900
              placeholder:text-slate-400
              outline-none
              transition
              focus:border-violet-300
              focus:ring-2
              focus:ring-violet-100
            "
          />

          <div className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-[#ECECEC] bg-[#FAFAFA] px-2 py-1 text-[10px] font-medium text-slate-500">
            ⌘K
          </div>
        </div>

        {/* Right */}

        <div className="flex items-center gap-2">

          {/* New */}

          <button
            className="
            flex
            h-10
            items-center
            gap-2
            rounded-xl
            bg-slate-900
            px-4
            text-sm
            font-medium
            text-white
            transition
            hover:bg-black
          "
          >
            <Plus size={14} />
            New
          </button>

          {/* AI */}

          <button
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-[#ECECEC]
            bg-white
            transition
            hover:bg-slate-50
          "
          >
            <Sparkles
              size={16}
              className="text-violet-600"
            />
          </button>

          {/* Notifications */}

          <button
            className="
            relative
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-[#ECECEC]
            bg-white
            transition
            hover:bg-slate-50
          "
          >
            <Bell
              size={16}
              className="text-slate-600"
            />

            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <div className="mx-2 h-5 w-px bg-[#ECECEC]" />

          {/* Profile */}

          <div className="flex items-center gap-2">

            <button
              className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-[#ECECEC]
              bg-white
              px-2
              py-1.5
              transition
              hover:bg-slate-50
            "
            >
              <div
                className="
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                bg-violet-100
              "
              >
                <span className="text-xs font-semibold text-violet-700">
                  {initials}
                </span>
              </div>

              <div className="text-left">
                <p className="text-xs font-semibold text-slate-900">
                  {user?.user_metadata?.name ||
                    "Loading..."}
                </p>

                <p className="text-[11px] text-slate-500">
                  {user?.email ||
                    ""}
                </p>
              </div>

              <ChevronDown
                size={14}
                className="text-slate-400"
              />
            </button>

            {/* Logout */}

            <button
              onClick={
                handleLogout
              }
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                border
                border-[#ECECEC]
                bg-white
                transition
                hover:bg-red-50
              "
            >
              <LogOut
                size={16}
                className="text-red-500"
              />
            </button>

          </div>

        </div>

      </div>
    </header>
  );
}