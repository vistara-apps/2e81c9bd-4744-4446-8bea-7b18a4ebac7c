'use client';

import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { TaskCard } from './TaskCard';
import { FilterChip } from './FilterChip';
import { SearchInput } from './SearchInput';
import { mockOpportunities } from '@/lib/mockData';
import { VolunteerOpportunity, TaskCategory } from '@/lib/types';
import { calculateMatchScore } from '@/lib/utils';

const categories: { value: TaskCategory; label: string; icon: string }[] = [
  { value: 'all', label: 'All', icon: '🌟' },
  { value: 'food_drive', label: 'Food', icon: '🍽️' },
  { value: 'community_garden', label: 'Garden', icon: '🌱' },
  { value: 'elderly_care', label: 'Care', icon: '👥' },
  { value: 'education', label: 'Teach', icon: '📚' },
  { value: 'cleanup', label: 'Clean', icon: '🧹' },
];

export function TaskDiscovery() {
  const [opportunities, setOpportunities] = useState<VolunteerOpportunity[]>([]);
  const [filteredOpportunities, setFilteredOpportunities] = useState<VolunteerOpportunity[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      const sortedOpportunities = [...mockOpportunities].sort((a, b) => {
        // Sort by urgency and match score
        const urgencyOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        const aScore = urgencyOrder[a.urgencyLevel];
        const bScore = urgencyOrder[b.urgencyLevel];
        return bScore - aScore;
      });
      
      setOpportunities(sortedOpportunities);
      setFilteredOpportunities(sortedOpportunities);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let filtered = opportunities;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(opp => opp.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(opp =>
        opp.title.toLowerCase().includes(query) ||
        opp.description.toLowerCase().includes(query) ||
        opp.location.city.toLowerCase().includes(query) ||
        opp.skillRequired.some(skill => skill.toLowerCase().includes(query))
      );
    }

    setFilteredOpportunities(filtered);
  }, [opportunities, selectedCategory, searchQuery]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 card-shadow animate-pulse">
          <div className="h-10 bg-gray-200 rounded-lg mb-4"></div>
          <div className="flex space-x-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-8 w-16 bg-gray-200 rounded-full"></div>
            ))}
          </div>
        </div>
        
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white/90 backdrop-blur-sm rounded-lg p-6 card-shadow animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
              <div className="flex justify-between items-center">
                <div className="h-6 bg-gray-200 rounded w-20"></div>
                <div className="h-8 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Local Volunteers
        </h2>
        <p className="text-text-secondary">
          Locating volunteers near you
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 card-shadow">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search tasks, skills, or locations..."
        />
        
        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map(category => (
            <FilterChip
              key={category.value}
              label={`${category.icon} ${category.label}`}
              isActive={selectedCategory === category.value}
              onClick={() => setSelectedCategory(category.value)}
            />
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {filteredOpportunities.length === 0 ? (
          <div className="text-center py-12 bg-white/90 backdrop-blur-sm rounded-lg card-shadow">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              No tasks found
            </h3>
            <p className="text-text-secondary">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          filteredOpportunities.map(opportunity => (
            <TaskCard
              key={opportunity.opportunityId}
              opportunity={opportunity}
              variant="volunteerOpportunity"
            />
          ))
        )}
      </div>

      {/* Bottom Actions */}
      <div className="flex space-x-3 pt-4">
        <button className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200">
          Try It
        </button>
        <button className="flex-1 bg-white text-foreground py-3 px-6 rounded-lg font-medium border border-border hover:bg-gray-50 transition-colors duration-200">
          Contact Now
        </button>
        <button className="px-6 py-3 bg-gray-100 text-text-secondary rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200">
          Cancel
        </button>
      </div>
    </div>
  );
}
