import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { residentUser, communityProjects, notifications, parkingAssignments } from "@/lib/data";
import { Vote, Bell, ParkingCircle } from "lucide-react";

export default function ResidentDashboard() {
  const userNotifications = notifications.filter(n => n.userId === residentUser.id && !n.read).length;
  const projectsInVoting = communityProjects.filter(p => p.status === 'voting').length;
  const userParking = parkingAssignments.find(p => p.userId === residentUser.id && p.status === 'active');
  
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
        Bienvenido, {residentUser.fullName.split(' ')[0]}
      </h1>
      <p className="text-muted-foreground mb-6">
        Este es su resumen de actividad en la comunidad.
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Notificaciones Pendientes
            </CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userNotifications}</div>
            <p className="text-xs text-muted-foreground">
              Alertas y mensajes sin leer
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Proyectos en Votación
            </CardTitle>
            <Vote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectsInVoting}</div>
            <p className="text-xs text-muted-foreground">
              Participe en las decisiones de la comunidad
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Mi Parqueadero
            </CardTitle>
            <ParkingCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userParking ? userParking.parkingSpotId.toUpperCase() : 'No Asignado'}</div>
            <p className="text-xs text-muted-foreground">
              {userParking ? `Válido hasta ${new Date(userParking.endDate).toLocaleDateString()}` : 'Sin asignación activa'}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
