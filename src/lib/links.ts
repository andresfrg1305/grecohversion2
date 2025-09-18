import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Users,
  ParkingCircle,
  FolderKanban,
  Bell,
  Home,
  Vote,
} from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const adminNavLinks = [
  { href: '/admin', label: 'Dashboard', iconName: 'LayoutDashboard' },
  { href: '/admin/residents', label: 'Residentes', iconName: 'Users' },
  { href: '/admin/parking', label: 'Parqueaderos', iconName: 'ParkingCircle' },
  { href: '/admin/projects', label: 'Proyectos', iconName: 'FolderKanban' },
  { href: '/admin/notifications', label: 'Notificaciones', iconName: 'Bell' },
] as const;

export const residentNavLinks = [
  { href: '/resident', label: 'Inicio', iconName: 'Home' },
  { href: '/resident/projects', label: 'Proyectos y Votación', iconName: 'Vote' },
  { href: '/resident/parking', label: 'Mi Parqueadero', iconName: 'ParkingCircle' },
  { href: '/resident/notifications', label: 'Notificaciones', iconName: 'Bell' },
] as const;

export const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
  ParkingCircle,
  FolderKanban,
  Bell,
  Home,
  Vote,
};

export type AppNavLink = (typeof adminNavLinks)[number] | (typeof residentNavLinks)[number];