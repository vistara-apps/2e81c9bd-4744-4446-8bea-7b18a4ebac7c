'use client';

import { useState } from 'react';
import { Clock, MapPin, Users, AlertCircle } from 'lucide-react';
import { VolunteerOpportunity } from '@/lib/types';
import { formatTimeAgo, getUrgencyColor, getCategoryIcon } from '@/lib/utils';
import { CTAButton } from './CTAButton';

interface TaskCardProps {
  opportunity: VolunteerOpportunity;
  variant?: 'volunteerOpportunity';
}

export function TaskCard({ opportunity, variant = 'volunteerOpportunity' }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isInterested, setIsInterested] = useState(false);

  const handleExpressInterest = () => {
    setIsInterested(!isInterested);
    // Here you would typically make an API call
  };

  const handleAcceptTask = () => {
    // Here you would typically make an API call to accept the task
    console.log('Accepting task:', opportunity.opportunityId);
  };

  const urgencyColorClass = getUrgencyColor(opportunity.urgencyLevel);
  const categoryIcon = getCategoryIcon(opportunity.category);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 card-shadow animate-slide-up hover:shadow-lg transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3 flex-1">
          <div className="text-2xl">{categoryIcon}</div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-lg leading-tight">
              {opportunity.title}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${urgencyColorClass}`}>
                {opportunity.urgencyLevel}
              </span>
              <span className="text-sm text-text-secondary">
                {formatTimeAgo(opportunity.postedAt)}
              </span>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 text-text-secondary hover:text-foreground transition-colors duration-200"
        >
          <svg
            className={`w-5 h-5 transform transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm mb-4 leading-relaxed">
        {isExpanded ? opportunity.description : `${opportunity.description.slice(0, 100)}...`}
      </p>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <MapPin className="w-4 h-4" />
          <span>{opportunity.location.address}, {opportunity.location.city}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Clock className="w-4 h-4" />
          <span>{opportunity.timeRequirement}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Users className="w-4 h-4" />
          <span>
            {opportunity.volunteersMatched}/{opportunity.volunteersNeeded} volunteers
          </span>
        </div>
      </div>

      {/* Skills Required */}
      {isExpanded && opportunity.skillRequired.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-foreground mb-2">Skills needed:</h4>
          <div className="flex flex-wrap gap-2">
            {opportunity.skillRequired.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Deadline Warning */}
      {opportunity.deadline && (
        <div className="flex items-center space-x-2 text-sm text-orange-600 bg-orange-50 p-2 rounded-md mb-4">
          <AlertCircle className="w-4 h-4" />
          <span>Deadline: {new Date(opportunity.deadline).toLocaleDateString()}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex space-x-3">
        <CTAButton
          variant="primary"
          onClick={handleAcceptTask}
          className="flex-1"
        >
          Accept Task
        </CTAButton>
        
        <CTAButton
          variant={isInterested ? "primary" : "secondary"}
          onClick={handleExpressInterest}
          className="flex-1"
        >
          {isInterested ? "Interested ✓" : "Express Interest"}
        </CTAButton>
      </div>
    </div>
  );
}
