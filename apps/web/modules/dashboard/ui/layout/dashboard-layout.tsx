import { SidebarProvider } from "@/@workspace/packages/ui/src/components/sidebar"
import { Authguard } from "@/modules/auth/ui/component/auth-guard"
import { OrganizationGuard } from "@/modules/auth/ui/component/organization-guard"
import { cookies } from "next/headers"
import { DashbaordSidebar } from "../component/dashboard-sidebar"

export default async function TheDashbaordLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies();
  const sidebarState = cookieStore.get("sidebar_state")?.value;
  const defaultOpen = sidebarState === "true";

  return (
    <Authguard>
      <OrganizationGuard>
        <SidebarProvider defaultOpen={defaultOpen}>
          <DashbaordSidebar />
          <main className="flex flex-1 flex-col">
            {children}
          </main>
        </SidebarProvider>
      </OrganizationGuard>
    </Authguard>
  );
}
