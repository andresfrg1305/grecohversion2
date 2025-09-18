import type { Profile, CommunityProject, ParkingSpot, ParkingAssignment, Vehicle, Notification } from './types';
import { placeholderImages } from './placeholder-images';

const securityImage = placeholderImages.find(p => p.id === 'project-security');
const gardenImage = placeholderImages.find(p => p.id === 'project-garden');

// Function to generate a simple hashCode from a string
const hashCode = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash;
};

// Function to generate a color from a string
const stringToColor = (str: string) => {
  const hash = hashCode(str);
  const h = Math.abs(hash) % 360;
  return `hsl(${h}, 50%, 70%)`;
};

// Function to create a data URI for an SVG avatar
const createAvatarSvg = (name: string) => {
  const bgColor = stringToColor(name);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150" fill="none">
    <circle cx="75" cy="75" r="75" fill="${bgColor}"/>
    <path d="M75 86C66.1634 86 59 93.1634 59 102V110H91V102C91 93.1634 83.8366 86 75 86Z" fill="white"/>
    <circle cx="75" cy="67" r="15" fill="white"/>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};


export const adminUser: Profile = {
  id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  email: 'admin@grecoph.com',
  fullName: 'Admin General',
  role: 'admin',
  phone: '3001234567',
  createdAt: '2023-01-01T08:00:00Z',
  avatarUrl: createAvatarSvg('Admin General'),
};

export const residentUser: Profile = {
  id: '00000001-e5f6-7890-1234-567890abcdef',
  email: 'residente1@grecoph.com',
  fullName: 'Ana María Rojas',
  role: 'resident',
  phone: '3109876543',
  interiorNumber: 2,
  houseNumber: '14',
  createdAt: '2023-01-15T10:00:00Z',
  avatarUrl: createAvatarSvg('Ana María Rojas'),
};

export const profiles: Profile[] = [
  adminUser,
  residentUser,
  { id: '00000002-e5f6-7890-1234-567890abcdef', email: 'residente2@grecoph.com', fullName: 'Carlos Andrés Pérez', role: 'resident', phone: '3111234567', interiorNumber: 1, houseNumber: '02', createdAt: '2023-02-01T14:30:00Z', avatarUrl: createAvatarSvg('Carlos Andrés Pérez') },
  { id: '00000003-e5f6-7890-1234-567890abcdef', email: 'residente3@grecoph.com', fullName: 'Beatriz Elena Vélez', role: 'resident', phone: '3207654321', interiorNumber: 5, houseNumber: '11', createdAt: '2023-02-20T18:00:00Z', avatarUrl: createAvatarSvg('Beatriz Elena Vélez') },
  { id: '00000004-e5f6-7890-1234-567890abcdef', email: 'residente4@grecoph.com', fullName: 'David Santiago Gómez', role: 'resident', phone: '3145558899', interiorNumber: 8, houseNumber: '05', createdAt: '2023-03-10T09:00:00Z', avatarUrl: createAvatarSvg('David Santiago Gómez') },
];

export const vehicles: Vehicle[] = [
  { id: 'v1', userId: '00000001-e5f6-7890-1234-567890abcdef', licensePlate: 'ABC123', brand: 'Renault', model: 'Duster', color: 'Gris', active: true },
  { id: 'v2', userId: '00000002-e5f6-7890-1234-567890abcdef', licensePlate: 'XYZ789', brand: 'Chevrolet', model: 'Onix', color: 'Rojo', active: true },
  { id: 'v3', userId: '00000003-e5f6-7890-1234-567890abcdef', licensePlate: 'DEF456', brand: 'Nissan', model: 'Versa', color: 'Blanco', active: true },
  { id: 'v4', userId: '00000004-e5f6-7890-1234-567890abcdef', licensePlate: 'GHI789', brand: 'Toyota', model: 'Corolla', color: 'Negro', active: false },
];

export const parkingSpots: ParkingSpot[] = Array.from({ length: 32 }, (_, i) => ({
  id: `ps${i + 1}`,
  spotNumber: `P${(i + 1).toString().padStart(2, '0')}`,
  status: 'available',
  location: 'Sótano 1'
}));

// Simulate some assignments
parkingSpots[0].status = 'assigned';
parkingSpots[1].status = 'assigned';
parkingSpots[2].status = 'occupied';
parkingSpots[3].status = 'assigned';

export const parkingAssignments: ParkingAssignment[] = [
  { id: 'pa1', parkingSpotId: 'ps1', userId: '00000001-e5f6-7890-1234-567890abcdef', vehicleId: 'v1', startDate: '2024-05-01', endDate: '2024-05-31', paymentStatus: 'paid', status: 'active', createdAt: '2024-05-01T08:00:00Z' },
  { id: 'pa2', parkingSpotId: 'ps2', userId: '00000002-e5f6-7890-1234-567890abcdef', vehicleId: 'v2', startDate: '2024-05-01', endDate: '2024-05-31', paymentStatus: 'paid', status: 'active', createdAt: '2024-05-01T08:05:00Z' },
  { id: 'pa3', parkingSpotId: 'ps4', userId: '00000003-e5f6-7890-1234-567890abcdef', vehicleId: 'v3', startDate: '2024-05-15', endDate: '2024-06-15', paymentStatus: 'unpaid', status: 'active', createdAt: '2024-05-15T09:00:00Z' },
];

export const communityProjects: CommunityProject[] = [
  {
    id: 'proj1',
    title: 'Instalación cámaras de seguridad',
    description: 'Instalación de 10 nuevas cámaras de seguridad en puntos ciegos del conjunto para mejorar la vigilancia.',
    justification: 'Se han reportado varios incidentes en zonas con poca visibilidad. Las cámaras disuadirán a los infractores y proporcionarán evidencia en caso de incidentes.',
    priority: 'high',
    budget: 8500000,
    status: 'voting',
    votingDeadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    createdAt: '2024-05-10T11:00:00Z',
    quotes: [
      { id: 'q1a', projectId: 'proj1', providerName: 'Seguridad Total', amount: 8500000, description: 'Cámaras Full HD, DVR 16 canales', fileUrl: securityImage?.imageUrl, fileName: 'cotizacion_seguridad_total.pdf', createdAt: '2024-05-09T10:00:00Z' },
      { id: 'q1b', projectId: 'proj1', providerName: 'VigiTech', amount: 9200000, description: 'Cámaras 4K, análisis de video AI', fileUrl: securityImage?.imageUrl, fileName: 'cotizacion_vigitech.pdf', createdAt: '2024-05-08T15:00:00Z' },
    ],
    votes: [
        { id: 'vote1', projectId: 'proj1', userId: '00000002-e5f6-7890-1234-567890abcdef', voteChoice: 'q1a', createdAt: '2024-05-11T10:00:00Z' },
    ],
  },
  {
    id: 'proj2',
    title: 'Mejoramiento jardines',
    description: 'Renovación de los jardines de las zonas comunes, incluyendo nuevas plantas, sistema de riego y decoración.',
    justification: 'Los jardines actuales están descuidados y dan una mala imagen al conjunto. Un espacio verde agradable mejora la calidad de vida de los residentes.',
    priority: 'medium',
    budget: 4000000,
    status: 'proposal',
    createdBy: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    createdAt: '2024-05-20T15:00:00Z',
    quotes: [
      { id: 'q2a', projectId: 'proj2', providerName: 'Jardines El Edén', amount: 4000000, description: 'Diseño paisajístico incluido', fileUrl: gardenImage?.imageUrl, fileName: 'cotizacion_jardines_eden.pdf', createdAt: '2024-05-19T11:00:00Z' },
    ],
    votes: [],
  },
];

export const notifications: Notification[] = [
    { id: 'n1', userId: '00000001-e5f6-7890-1234-567890abcdef', title: 'Nuevo proyecto en votación', message: 'El proyecto "Instalación cámaras de seguridad" está disponible para su votación.', type: 'project', read: false, createdAt: '2024-05-10T11:05:00Z' },
    { id: 'n2', userId: '00000002-e5f6-7890-1234-567890abcdef', title: 'Asignación de parqueadero', message: 'Se le ha asignado el parqueadero P02 del 01/05 al 31/05.', type: 'parking', read: true, createdAt: '2024-05-01T08:05:00Z' },
    { id: 'n3', userId: '00000003-e5f6-7890-1234-567890abcdef', title: 'Recordatorio de pago', message: 'Su pago de parqueadero para el periodo actual está pendiente.', type: 'payment', read: false, createdAt: '2024-05-20T10:00:00Z' },
]

// Helper functions to query mock data
export const getProfileByEmail = (email: string): Profile | undefined => profiles.find(p => p.email === email);
export const getResidentById = (id: string): Profile | undefined => profiles.find(p => p.id === id && p.role === 'resident');
export const getVehicleById = (id: string): Vehicle | undefined => vehicles.find(v => v.id === id);
export const getParkingSpotById = (id:string): ParkingSpot | undefined => parkingSpots.find(p => p.id === id);