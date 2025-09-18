import { DashboardLayout } from "@/components/dashboard-layout";
import { adminUser, getProfileByEmail } from "@/lib/data";
import { adminNavLinks } from "@/lib/links";
import { redirect } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // In a real app, you'd get the user from an auth session.
  const user = getProfileByEmail(adminUser.email);
  if (!user) {
    redirect('/');
  }
  
  return (
    <DashboardLayout user={user} navLinks={adminNavLinks}>
      {children}
    </DashboardLayout>
  );
}
