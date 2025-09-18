import {
  LayoutDashboard,
  Users,
  ParkingCircle,
  FolderKanban,
  Bell,
  Home,
  Vote,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const adminLinks: NavLink[] = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/residents', label: 'Residentes', icon: Users },
  { href: '/admin/parking', label: 'Parqueaderos', icon: ParkingCircle },
  { href: '/admin/projects', label: 'Proyectos', icon: FolderKanban },
  { href: '/admin/notifications', label: 'Notificaciones', icon: Bell },
];

export const residentLinks: NavLink[] = [
  { href: '/resident', label: 'Inicio', icon: Home },
  { href: '/resident/projects', label: 'Proyectos y Votación', icon: Vote },
  { href: '/resident/parking', label: 'Mi Parqueadero', icon: ParkingCircle },
  { href: '/resident/notifications', label: 'Notificaciones', icon: Bell },
];
