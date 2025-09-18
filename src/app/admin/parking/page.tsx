'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { parkingAssignments, parkingSpots, profiles, vehicles } from "@/lib/data";
import { FileDown, MoreHorizontal, PlusCircle, ChevronDown } from "lucide-react";
import type { jsPDF } from 'jspdf';
import Link from "next/link";

interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: any) => jsPDF;
}

export default function AdminParkingPage() {

    const getAssignmentInfo = (spotId: string) => {
        const assignment = parkingAssignments.find(a => a.parkingSpotId === spotId && a.status === 'active');
        if (!assignment) return null;

        const resident = profiles.find(p => p.id === assignment.userId);
        const vehicle = vehicles.find(v => v.id === assignment.vehicleId);

        return {
            residentName: resident?.fullName || 'N/A',
            licensePlate: vehicle?.licensePlate || 'N/A',
            paymentStatus: assignment.paymentStatus,
        };
    }

    const handleExportCsv = () => {
        const headers = ["# Parqueo", "Estado", "Residente Asignado", "Placa Vehículo", "Estado Pago"];
        
        const data = parkingSpots.map(spot => {
            const assignmentInfo = getAssignmentInfo(spot.id);
            const statusText = spot.status === 'available' ? 'Disponible' : spot.status === 'occupied' ? 'Ocupado' : 'Asignado';
            const paymentStatusText = assignmentInfo ? (assignmentInfo.paymentStatus === 'paid' ? 'Pagado' : 'Pendiente') : '';

            return [
                spot.spotNumber,
                statusText,
                assignmentInfo?.residentName || '',
                assignmentInfo?.licensePlate || '',
                paymentStatusText
            ].join(',');
        });

        const csvContent = [headers.join(','), ...data].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.href) {
            URL.revokeObjectURL(link.href);
        }
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.setAttribute('download', 'estado_parqueaderos.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExportPdf = async () => {
        const { default: jsPDF } = await import('jspdf');
        await import('jspdf-autotable');

        const doc = new jsPDF() as jsPDFWithAutoTable;
        
        const tableHeaders = [["# Parqueo", "Estado", "Residente Asignado", "Placa Vehículo", "Estado Pago"]];
        const tableData = parkingSpots.map(spot => {
            const assignmentInfo = getAssignmentInfo(spot.id);
            const statusText = spot.status === 'available' ? 'Disponible' : spot.status === 'occupied' ? 'Ocupado' : 'Asignado';
            const paymentStatusText = assignmentInfo ? (assignmentInfo.paymentStatus === 'paid' ? 'Pagado' : 'Pendiente') : '—';
            
            return [
                spot.spotNumber,
                statusText,
                assignmentInfo?.residentName || '—',
                assignmentInfo?.licensePlate || '—',
                paymentStatusText,
            ];
        });

        doc.autoTable({
            head: tableHeaders,
            body: tableData,
            startY: 20,
        });

        doc.text("Estado de Parqueaderos", 14, 15);
        doc.save('estado_parqueaderos.pdf');
    };

  return (
    <>
        <div className="flex items-center gap-4">
            <h1 className="flex-1 shrink-0 whitespace-nowrap text-3xl font-bold tracking-tight font-headline">
                Gestión de Parqueaderos
            </h1>
            <div className="ml-auto flex items-center gap-2">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="h-8 gap-1">
                            <FileDown className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                Exportar
                            </span>
                             <ChevronDown className="h-3.5 w-3.5" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Formatos</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleExportCsv}>Exportar a CSV</DropdownMenuItem>
                        <DropdownMenuItem onClick={handleExportPdf}>Exportar a PDF</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button size="sm" className="h-8 gap-1" asChild>
                    <Link href="/admin/parking/assign">
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Asignar Parqueadero
                        </span>
                    </Link>
                </Button>
            </div>
      </div>
      <Card className="mt-6">
        <CardHeader>
            <CardTitle>Estado de Parqueaderos</CardTitle>
            <CardDescription>
                Visualice y gestione todos los espacios de parqueo de la comunidad.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead># Parqueo</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="hidden md:table-cell">Residente Asignado</TableHead>
                        <TableHead className="hidden md:table-cell">Placa Vehículo</TableHead>
                        <TableHead className="hidden sm:table-cell">Estado Pago</TableHead>
                        <TableHead>
                            <span className="sr-only">Acciones</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {parkingSpots.map((spot) => {
                        const assignmentInfo = getAssignmentInfo(spot.id);
                        const statusVariant = spot.status === 'available' ? 'secondary' : spot.status === 'occupied' ? 'default' : 'outline';
                        const statusText = spot.status === 'available' ? 'Disponible' : spot.status === 'occupied' ? 'Ocupado' : 'Asignado';

                        return (
                            <TableRow key={spot.id}>
                                <TableCell className="font-medium">{spot.spotNumber}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant}>{statusText}</Badge>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">
                                    {assignmentInfo?.residentName || '—'}
                                </TableCell>
                                <TableCell className="hidden md:table-cell">
                                    {assignmentInfo?.licensePlate || '—'}
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                    {assignmentInfo ? (
                                        <Badge variant={assignmentInfo.paymentStatus === 'paid' ? 'default' : 'destructive'}>
                                            {assignmentInfo.paymentStatus === 'paid' ? 'Pagado' : 'Pendiente'}
                                        </Badge>
                                    ) : '—'}
                                </TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                            <DropdownMenuItem disabled={spot.status !== 'available'}>Asignar</DropdownMenuItem>
                                            <DropdownMenuItem disabled={spot.status === 'available'}>Liberar</DropdownMenuItem>
                                            <DropdownMenuItem>Ver Historial</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}
