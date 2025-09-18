export type UserRole = 'admin' | 'resident';

export interface Profile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  interiorNumber?: number;
  houseNumber?: string;
  createdAt: string;
  avatarUrl: string;
}

export interface Vehicle {
  id: string;
  userId: string;
  licensePlate: string;
  brand: string;
  model: string;
  color: string;
  active: boolean;
}

export interface ParkingSpot {
  id: string;
  spotNumber: string; // P01 to P32
  status: 'available' | 'occupied' | 'assigned';
  location?: string;
}

export interface ParkingAssignment {
  id: string;
  parkingSpotId: string;
  userId: string;
  vehicleId: string;
  startDate: string;
  endDate: string;
  paymentStatus: 'paid' | 'unpaid';
  status: 'active' | 'expired' | 'cancelled';
  createdAt: string;
}

export interface CommunityProject {
  id: string;
  title: string;
  description: string;
  justification: string;
  priority: 'high' | 'medium' | 'low';
  viability?: string;
  budget: number;
  status: 'proposal' | 'voting' | 'approved' | 'rejected';
  votingDeadline?: string;
  createdBy: string; // user id
  createdAt: string;
  quotes: ProjectQuote[];
  votes: ProjectVote[];
}

export interface ProjectQuote {
  id: string;
  projectId: string;
  providerName: string;
  amount: number;
  description: string;
  fileUrl?: string;
  fileName?: string;
  createdAt: string;
}

export interface ProjectVote {
  id: string;
  projectId: string;
  userId: string;
  voteChoice: string; // quote id
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'parking' | 'project' | 'general' | 'payment';
  read: boolean;
  createdAt: string;
}
