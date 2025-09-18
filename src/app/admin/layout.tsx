import { DashboardLayout } from "@/components/dashboard-layout";
import { adminUser, getProfileByEmail } from "@/lib/data";
import { adminLinks } from "@/lib/links";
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
    <DashboardLayout user={user} navLinks={adminLinks}>
      {children}
    </DashboardLayout>
  );
}
