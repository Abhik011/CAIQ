import Sidebar from "../../components/layout/sidebar";
import Topbar from "../../components/layout/topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">

      {/* Sidebar */}
      <Sidebar />

      {/* Content */}
      <main className="ml-[240px] min-h-screen">

        <div className="px-8 py-5">

          <Topbar />

          <div className="mt-5">
            {children}
          </div>

        </div>

      </main>

    </div>
  );
}