'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { ProfileBadge } from './ProfileBadge';
import { mockUserProfile } from '@/lib/mockData';
import { UserProfile } from '@/lib/types';

export function ProfileSection() {
  const { context } = useMiniKit();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading user profile
    const timer = setTimeout(() => {
      setUserProfile(mockUserProfile);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 card-shadow animate-pulse">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-24"></div>
          </div>
        </div>
      </div>
    );
  }

  const displayName = context?.user?.displayName || 'Volunteer';
  const profileImage = context?.user?.pfpUrl;

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 card-shadow animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <ProfileBadge
          name={displayName}
          avatar={profileImage}
          subtitle={`${userProfile?.impactStats.tasksCompleted || 0} tasks completed`}
        />
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">
            {userProfile?.impactStats.totalHours || 0}
          </div>
          <div className="text-xs text-text-secondary">hours volunteered</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-lg font-semibold text-foreground">
            {userProfile?.impactStats.organizationsHelped || 0}
          </div>
          <div className="text-xs text-text-secondary">orgs helped</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-accent">
            {userProfile?.impactStats.currentStreak || 0}
          </div>
          <div className="text-xs text-text-secondary">day streak</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-foreground">
            {userProfile?.user.skills.length || 0}
          </div>
          <div className="text-xs text-text-secondary">skills</div>
        </div>
      </div>
    </div>
  );
}
