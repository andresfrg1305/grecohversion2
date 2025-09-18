'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { parkingSpots, profiles, vehicles } from '@/lib/data';
import { Loader2, Calendar as CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const assignmentSchema = z.object({
  residentId: z.string().min(1, 'Debe seleccionar un residente.'),
  parkingSpotId: z.string().min(1, 'Debe seleccionar un parqueadero.'),
  vehicleId: z.string().min(1, 'Debe seleccionar un vehículo.'),
  startDate: z.date({
    required_error: 'La fecha de inicio es requerida.',
  }),
  endDate: z.date({
    required_error: 'La fecha de fin es requerida.',
  }),
});

type AssignmentFormValues = z.infer<typeof assignmentSchema>;

export function AssignParkingForm() {
  const { toast } = useToast();
  const [selectedResidentId, setSelectedResidentId] = useState<string | null>(null);

  const residents = profiles.filter(p => p.role === 'resident');
  const availableSpots = parkingSpots.filter(s => s.status === 'available');
  const residentVehicles = vehicles.filter(v => v.userId === selectedResidentId && v.active);

  const form = useForm<AssignmentFormValues>({
    resolver: zodResolver(assignmentSchema),
  });

  const handleResidentChange = (residentId: string) => {
    setSelectedResidentId(residentId);
    form.setValue('residentId', residentId);
    form.resetField('vehicleId');
  };

  const onSubmit = (data: AssignmentFormValues) => {
    console.log(data);
    toast({
      title: 'Asignación Creada',
      description: 'El parqueadero ha sido asignado (simulación).',
    });
    form.reset();
    setSelectedResidentId(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Asignar Parqueadero</CardTitle>
        <CardDescription>
          Seleccione un residente, parqueadero, y vehículo para crear una nueva asignación.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="residentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Residente</FormLabel>
                  <Select onValueChange={handleResidentChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un residente" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {residents.map(r => (
                        <SelectItem key={r.id} value={r.id}>
                          {r.fullName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="parkingSpotId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Parqueadero Disponible</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccione un parqueadero" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {availableSpots.map(s => (
                          <SelectItem key={s.id} value={s.id}>
                            {s.spotNumber}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="vehicleId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehículo del Residente</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={!selectedResidentId}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccione un vehículo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {residentVehicles.map(v => (
                          <SelectItem key={v.id} value={v.id}>
                            {v.licensePlate} - {v.brand} {v.model}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      {residentVehicles.length === 0 && selectedResidentId
                        ? 'Este residente no tiene vehículos activos.'
                        : 'Seleccione primero un residente.'}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Fecha de Inicio</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Seleccione una fecha</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date('1900-01-01')}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Fecha de Fin</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Seleccione una fecha</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date('1900-01-01')}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {form.formState.isSubmitting ? 'Asignando...' : 'Asignar Parqueadero'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
