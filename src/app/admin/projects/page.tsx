import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default function AdminProjectsPage() {
  return (
    <>
      <div className="flex items-center gap-4">
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-3xl font-bold tracking-tight font-headline">
            Gestión de Proyectos
        </h1>
        <div className="ml-auto flex items-center gap-2">
            <Button asChild size="sm" className="h-8 gap-1">
                <Link href="/admin/projects/create">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Crear Proyecto
                </span>
                </Link>
            </Button>
        </div>
      </div>
      <p className="text-muted-foreground mt-2">
        Aquí podrá crear, editar y gestionar los proyectos de la comunidad.
      </p>
    </>
  );
}
