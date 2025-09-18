'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { suggestProjectPriority } from '@/ai/flows/suggest-project-priority';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const projectSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  justification: z.string().min(10, 'La justificación debe tener al menos 10 caracteres'),
  budget: z.coerce.number().min(0, 'El presupuesto debe ser un número positivo'),
  priority: z.enum(['low', 'medium', 'high']),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

export function AiProjectForm() {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: '',
      description: '',
      justification: '',
      budget: 0,
    },
  });

  const handleSuggestPriority = async () => {
    const description = form.getValues('description');
    const justification = form.getValues('justification');

    if (!description || !justification) {
      toast({
        variant: "destructive",
        title: "Campos requeridos",
        description: "Por favor, complete la descripción y justificación para sugerir una prioridad.",
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await suggestProjectPriority({ description, justification });
      form.setValue('priority', result.priority, { shouldValidate: true });
      toast({
        title: "Prioridad Sugerida",
        description: `La IA sugiere una prioridad '${result.priority}'.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error de IA",
        description: "No se pudo sugerir una prioridad. Intente de nuevo.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const onSubmit = (data: ProjectFormValues) => {
    console.log(data);
    toast({
        title: "Proyecto Enviado",
        description: "El proyecto ha sido creado (simulación).",
    });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className='font-headline'>Crear Nuevo Proyecto</CardTitle>
        <CardDescription>Complete los detalles del proyecto. Use la IA para obtener una sugerencia de prioridad.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título del Proyecto</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Remodelación zona común" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Textarea rows={4} placeholder="Describa en qué consiste el proyecto." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="justification"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Justificación</FormLabel>
                  <FormControl>
                    <Textarea rows={4} placeholder="Explique por qué este proyecto es necesario o beneficioso para la comunidad." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Presupuesto (COP)</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="5000000" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Prioridad</FormLabel>
                     <div className="flex gap-2 items-start">
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Seleccione una prioridad" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="low">Baja</SelectItem>
                            <SelectItem value="medium">Media</SelectItem>
                            <SelectItem value="high">Alta</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button type="button" variant="outline" onClick={handleSuggestPriority} disabled={isSuggesting}>
                            {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                            <span className="ml-2 hidden sm:inline">Sugerir</span>
                        </Button>
                     </div>
                     <FormDescription>La IA analizará la descripción y justificación.</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>

            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {form.formState.isSubmitting ? 'Creando...' : 'Crear Proyecto'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
