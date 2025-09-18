import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { communityProjects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { Clock } from "lucide-react";

export default function ResidentProjectsPage() {
    const projectsInVoting = communityProjects.filter(p => p.status === 'voting');

    return (
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
                Proyectos y Votación
            </h1>
            <p className="text-muted-foreground mb-6">
                Su voz es importante. Participe en las decisiones que mejoran nuestra comunidad.
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projectsInVoting.map(project => {
                    const totalVotes = project.quotes.reduce((acc, quote) => {
                        const quoteVotes = project.votes.filter(v => v.voteChoice === quote.id).length;
                        return acc + quoteVotes;
                    }, 0);

                    const projectImage = project.quotes[0]?.fileUrl;

                    return (
                        <Card key={project.id} className="flex flex-col">
                            <CardHeader>
                                {projectImage && 
                                    <div className="mb-4">
                                        <Image 
                                            src={projectImage} 
                                            alt={project.title} 
                                            width={400} 
                                            height={300} 
                                            className="rounded-lg object-cover aspect-[4/3]"
                                        />
                                    </div>
                                }
                                <CardTitle className="font-headline">{project.title}</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge variant={project.priority === 'high' ? 'destructive' : 'secondary'}>{project.priority}</Badge>
                                    <span className="text-sm text-muted-foreground">
                                        Presupuesto: {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(project.budget)}
                                    </span>
                                </div>
                                <CardDescription className="pt-2">{project.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <h4 className="font-semibold mb-2">Opciones de Votación</h4>
                                <div className="space-y-4">
                                    {project.quotes.map(quote => {
                                        const votesForQuote = project.votes.filter(v => v.voteChoice === quote.id).length;
                                        const votePercentage = totalVotes > 0 ? (votesForQuote / totalVotes) * 100 : 0;
                                        return (
                                            <div key={quote.id}>
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-sm font-medium">{quote.providerName}</span>
                                                    <span className="text-sm text-muted-foreground">{votesForQuote} voto(s)</span>
                                                </div>
                                                <Progress value={votePercentage} className="h-2" />
                                            </div>
                                        )
                                    })}
                                </div>
                            </CardContent>
                            <CardFooter className="flex-col items-start gap-4">
                                <div className="flex items-center text-sm text-muted-foreground w-full">
                                    <Clock className="h-4 w-4 mr-1.5" />
                                    {project.votingDeadline ? `Cierra en ${Math.ceil((new Date(project.votingDeadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24))} días` : 'Sin fecha límite'}
                                </div>
                                <Button className="w-full">Votar Ahora</Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
            {projectsInVoting.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <h3 className="text-lg font-semibold">No hay proyectos en votación</h3>
                    <p className="text-muted-foreground">Vuelva más tarde para ver nuevos proyectos.</p>
                </div>
            )}
        </div>
    );
}
