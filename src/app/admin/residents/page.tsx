import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { profiles } from "@/lib/data";
import { FileDown, PlusCircle } from "lucide-react";

export default function AdminResidentsPage() {
  const residents = profiles.filter(p => p.role === 'resident');

  return (
    <>
      <div className="flex items-center gap-4">
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-3xl font-bold tracking-tight font-headline">
          Gestión de Residentes
        </h1>
        <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 gap-1">
                <FileDown className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-rap">
                    Exportar
                </span>
            </Button>
            <Button size="sm" className="h-8 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Añadir Residente
                </span>
            </Button>
        </div>
      </div>
      <Card className="mt-6">
        <CardHeader>
            <CardTitle>Residentes de la Comunidad</CardTitle>
            <CardDescription>
                Un listado de todos los residentes registrados en la plataforma.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="hidden w-[100px] sm:table-cell">
                            <span className="sr-only">Avatar</span>
                        </TableHead>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Contacto</TableHead>
                        <TableHead className="hidden md:table-cell">
                            Vivienda
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                            Fecha de Registro
                        </TableHead>
                        <TableHead>
                            <span className="sr-only">Acciones</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {residents.map(resident => (
                        <TableRow key={resident.id}>
                            <TableCell className="hidden sm:table-cell">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={resident.avatarUrl} alt={resident.fullName} />
                                    <AvatarFallback>{resident.fullName.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </TableCell>
                            <TableCell className="font-medium">
                                {resident.fullName}
                            </TableCell>
                            <TableCell>
                                <div className="hidden text-sm text-muted-foreground md:inline">
                                    {resident.email}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {resident.phone}
                                </div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                                Int {resident.interiorNumber} - Casa {resident.houseNumber}
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                                {new Date(resident.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                                {/* Future actions can go here */}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}
