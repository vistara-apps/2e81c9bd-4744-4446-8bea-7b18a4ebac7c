export interface User {
  userId: string;
  farcasterId?: string;
  skills: string[];
  availability: 'immediate' | 'within_hour' | 'today' | 'this_week';
  pastActivities: string[];
  notificationPreferences: {
    immediate: boolean;
    daily: boolean;
    weekly: boolean;
  };
  location?: {
    lat: number;
    lng: number;
    city: string;
  };
}

export interface VolunteerOpportunity {
  opportunityId: string;
  title: string;
  description: string;
  location: {
    address: string;
    city: string;
    lat?: number;
    lng?: number;
  };
  timeRequirement: string; // e.g., "30 minutes", "1-2 hours"
  skillRequired: string[];
  urgencyLevel: 'low' | 'medium' | 'high' | 'urgent';
  postedBy: string; // NGO_ID
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  postedAt: string;
  deadline?: string;
  volunteersNeeded: number;
  volunteersMatched: number;
  category: 'food_drive' | 'community_garden' | 'elderly_care' | 'education' | 'cleanup' | 'other';
}

export interface Match {
  matchId: string;
  userId: string;
  opportunityId: string;
  matchTimestamp: string;
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  matchScore: number; // AI confidence score
}

export interface UserProfile {
  user: User;
  impactStats: {
    totalHours: number;
    tasksCompleted: number;
    organizationsHelped: number;
    currentStreak: number;
  };
}

export type TaskCategory = 'all' | 'food_drive' | 'community_garden' | 'elderly_care' | 'education' | 'cleanup' | 'other';

export type UrgencyLevel = 'low' | 'medium' | 'high' | 'urgent';
