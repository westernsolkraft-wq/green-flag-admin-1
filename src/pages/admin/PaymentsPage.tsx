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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

interface Payout {
  _id: string;
  listenerId: {
    _id: string;
    phone: string;
    bio?: string;
  };
  amount: number;
  upiId: string;
  status: 'PENDING' | 'COMPLETED' | 'REJECTED';
  requestedAt: string;
}

type StatusFilter = 'ALL' | 'PENDING' | 'COMPLETED' | 'REJECTED';

export default function PaymentsPage() {
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [filteredPayouts, setFilteredPayouts] = useState<Payout[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('PENDING');
  const [actionDialog, setActionDialog] = useState<{
    open: boolean;
    payout: Payout | null;
    action: 'complete' | 'reject';
  }>({ open: false, payout: null, action: 'complete' });
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const fetchPayouts = async () => {
    try {
      const data = await api.getPayouts();
      setPayouts(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load payouts',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPayouts();
  }, []);

  useEffect(() => {
    if (statusFilter === 'ALL') {
      setFilteredPayouts(payouts);
    } else {
      setFilteredPayouts(payouts.filter((p) => p.status === statusFilter));
    }
  }, [statusFilter, payouts]);

  const handleAction = async () => {
    if (!actionDialog.payout) return;

    setIsProcessing(true);
    try {
      if (actionDialog.action === 'complete') {
        await api.completePayout(actionDialog.payout._id);
        toast({
          title: 'Payment Completed',
          description: `₹${actionDialog.payout.amount} marked as paid`,
        });
      } else {
        await api.rejectPayout(actionDialog.payout._id);
        toast({
          title: 'Payment Rejected',
          description: 'Payout request has been rejected',
        });
      }
      fetchPayouts();
    } catch (error) {
      toast({
        title: 'Error',
        description: `Failed to ${actionDialog.action} payout`,
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
      setActionDialog({ open: false, payout: null, action: 'complete' });
    }
  };

  const getStatusBadge = (status: Payout['status']) => {
    switch (status) {
      case 'PENDING':
        return <Badge variant="secondary">Pending</Badge>;
      case 'COMPLETED':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>;
      case 'REJECTED':
        return <Badge variant="destructive">Rejected</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Payments</h1>
        <div className="h-64 rounded-lg bg-card animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Payments</h1>
        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as StatusFilter)}
        >
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="REJECTED">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Listener</TableHead>
              <TableHead>UPI ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Requested</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPayouts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  No payouts found
                </TableCell>
              </TableRow>
            ) : (
              filteredPayouts.map((payout) => (
                <TableRow key={payout._id}>
                  <TableCell className="font-medium">
                    {payout.listenerId?.phone || 'Unknown'}
                  </TableCell>
                  <TableCell className="font-mono text-sm">{payout.upiId}</TableCell>
                  <TableCell className="font-semibold">₹{payout.amount}</TableCell>
                  <TableCell>
                    {format(new Date(payout.requestedAt), 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell>{getStatusBadge(payout.status)}</TableCell>
                  <TableCell className="text-right space-x-2">
                    {payout.status === 'PENDING' && (
                      <>
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() =>
                            setActionDialog({ open: true, payout, action: 'complete' })
                          }
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Mark Paid
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setActionDialog({ open: true, payout, action: 'reject' })
                          }
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog
        open={actionDialog.open}
        onOpenChange={(open) =>
          !open && setActionDialog({ open: false, payout: null, action: 'complete' })
        }
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {actionDialog.action === 'complete' ? 'Confirm Payment' : 'Reject Payout'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {actionDialog.action === 'complete' ? (
                <>
                  Are you sure you sent <strong>₹{actionDialog.payout?.amount}</strong> to{' '}
                  <strong className="font-mono">{actionDialog.payout?.upiId}</strong>?
                </>
              ) : (
                <>
                  Are you sure you want to reject this payout request for{' '}
                  <strong>₹{actionDialog.payout?.amount}</strong>?
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isProcessing}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleAction}
              disabled={isProcessing}
              className={actionDialog.action === 'reject' ? 'bg-destructive hover:bg-destructive/90' : ''}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : actionDialog.action === 'complete' ? (
                'Confirm Paid'
              ) : (
                'Reject'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
