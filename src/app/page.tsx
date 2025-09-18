import { LoginForm } from "@/components/auth/login-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2 } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary/50">
      <Card className="w-full max-w-sm mx-4 shadow-xl">
        <CardHeader className="text-center">
            <div className="flex justify-center items-center mb-4">
                 <Building2 className="h-8 w-8 text-accent" />
            </div>
            <CardTitle className="text-2xl font-headline">ResControl</CardTitle>
            <CardDescription>Bienvenido de nuevo. Ingrese a su cuenta.</CardDescription>
        </CardHeader>
        <CardContent>
            <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
