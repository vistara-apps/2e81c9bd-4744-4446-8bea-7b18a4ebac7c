import { AppShell } from '@/components/AppShell';
import { TaskDiscovery } from '@/components/TaskDiscovery';
import { ProfileSection } from '@/components/ProfileSection';

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <ProfileSection />
        <TaskDiscovery />
      </div>
    </AppShell>
  );
}
