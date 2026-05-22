import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

interface Listener {
  _id: string;
  phone: string;
  bio?: string;
  languages?: string[];
  isVerified: boolean;
  isOnline?: boolean;
  createdAt: string;
}

export default function ListenersPage() {
  const [listeners, setListeners] = useState<Listener[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchListeners = async () => {
    try {
      const data = await api.getListeners();
      setListeners(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load listeners',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchListeners();
  }, []);

  const handleToggleVerify = async (listener: Listener) => {
    setActionLoading(`verify-${listener._id}`);
    try {
      await api.toggleListenerVerification(listener._id);
      toast({
        title: 'Success',
        description: `${listener.phone} ${listener.isVerified ? 'unverified' : 'verified'}`,
      });
      fetchListeners();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update verification status',
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleToggleStatus = async (listener: Listener) => {
    setActionLoading(`status-${listener._id}`);
    try {
      await api.toggleListenerStatus(listener._id);
      toast({
        title: 'Success',
        description: `Listener status updated`,
      });
      fetchListeners();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update status',
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Listeners</h1>
        <div className="h-64 rounded-lg bg-card animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Listeners</h1>
        <span className="text-sm text-muted-foreground">{listeners.length} total</span>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Phone</TableHead>
              <TableHead>Bio</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listeners.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  No listeners found
                </TableCell>
              </TableRow>
            ) : (
              listeners.map((listener) => (
                <TableRow key={listener._id}>
                  <TableCell className="font-medium">{listener.phone}</TableCell>
                  <TableCell className="max-w-48 truncate">
                    {listener.bio || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell>
                    <Badge variant={listener.isOnline ? 'default' : 'secondary'}>
                      {listener.isOnline ? 'Online' : 'Offline'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {listener.isVerified ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </TableCell>
                  <TableCell>
                    {format(new Date(listener.createdAt), 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      variant={listener.isVerified ? 'outline' : 'default'}
                      size="sm"
                      onClick={() => handleToggleVerify(listener)}
                      disabled={actionLoading === `verify-${listener._id}`}
                    >
                      {actionLoading === `verify-${listener._id}` ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : listener.isVerified ? (
                        'Revoke'
                      ) : (
                        'Verify'
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleStatus(listener)}
                      disabled={actionLoading === `status-${listener._id}`}
                    >
                      {actionLoading === `status-${listener._id}` ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        'Toggle Status'
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
