import { DashboardLayout } from "@/components/dashboard-layout";
import { residentUser, getProfileByEmail } from "@/lib/data";
import { residentNavLinks } from "@/lib/links";
import { redirect } from "next/navigation";

export default function ResidentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // In a real app, you'd get the user from an auth session.
  const user = getProfileByEmail(residentUser.email);
  if (!user) {
    redirect('/');
  }

  return (
    <DashboardLayout user={user} navLinks={residentNavLinks}>
      {children}
    </DashboardLayout>
  );
}
