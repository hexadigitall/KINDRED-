export type TaskStatus = 'OPEN' | 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'DISPUTED';

export type UserTier = 'Apprentice' | 'Journeyman' | 'Master' | 'Elder';

export interface UserProfile {
  uid: string;
  displayName: string | null;
  photoURL: string | null;
  skills: string[];
  balance: number;
  tasksCompleted: number;
  tier: UserTier;
  createdAt: any;
}

export interface Task {
  id: string;
  seekerId: string;
  seekerName: string;
  helperId?: string;
  helperName?: string;
  title: string;
  description: string;
  category: string;
  bounty: number;
  status: TaskStatus;
  images: string[];
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  createdAt: any;
  updatedAt: any;
}

export interface Transaction {
  id: string;
  type: 'STIPEND' | 'ESCROW_LOCK' | 'ESCROW_RELEASE' | 'FEE' | 'BURN';
  amount: number;
  from?: string;
  to?: string;
  taskId?: string;
  timestamp: any;
}
