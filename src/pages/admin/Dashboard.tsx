import { useEffect, useState } from 'react';
import { Users, Headphones, Activity, Wallet } from 'lucide-react';
import { api } from '@/lib/api';
import { StatsCard } from '@/components/admin/StatsCard';
import { useToast } from '@/hooks/use-toast';

interface Stats {
  totalUsers: number;
  totalListeners: number;
  activeListeners: number;
  pendingPayouts: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api.getStats();
        setStats(data);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to load dashboard stats',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [toast]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-lg bg-card animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Users"
          value={stats?.totalUsers ?? 0}
          icon={Users}
          description="Registered users"
        />
        <StatsCard
          title="Total Listeners"
          value={stats?.totalListeners ?? 0}
          icon={Headphones}
          description="Active listener profiles"
        />
        <StatsCard
          title="Active Listeners"
          value={stats?.activeListeners ?? 0}
          icon={Activity}
          description="Currently online"
        />
        <StatsCard
          title="Pending Payouts"
          value={stats?.pendingPayouts ?? 0}
          icon={Wallet}
          description="Awaiting approval"
        />
      </div>
    </div>
  );
}
