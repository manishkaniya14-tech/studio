
"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminRequests, type ServiceRequest } from "@/lib/data";
import { Trash2, Check, X, Clock } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ServiceRequestsTable() {
  const { translations } = useLanguage();
  const [requests, setRequests] = React.useState<ServiceRequest[]>([]);
  const [_, setForceRender] = React.useState(0);


  React.useEffect(() => {
    const filteredAndSortedRequests = [...adminRequests]
        .filter(request => request.service.startsWith('Appointment:') || request.service.length > 20 && (!request.service.startsWith("Loan Application:") && !request.service.startsWith("Scheme Application:"))) 
        .sort((a, b) => b.age - a.age);
    setRequests(filteredAndSortedRequests);
  }, []);

  const handleRemove = (requestId: string) => {
    const requestIndex = adminRequests.findIndex(req => req.id === requestId);
    if (requestIndex > -1) {
        adminRequests.splice(requestIndex, 1);
    }
    setRequests(requests.filter((request) => request.id !== requestId));
  };
  
  const handleStatusChange = (requestId: string, newStatus: ServiceRequest['status']) => {
    const appIndex = adminRequests.findIndex(app => app.id === requestId);
    if(appIndex !== -1) {
        adminRequests[appIndex].status = newStatus;
    }
    setForceRender(v => v + 1); // Force re-render
  };

  const getStatusVariant = (status: ServiceRequest['status']) => {
    switch (status) {
      case 'Approved':
        return 'default';
      case 'Pending':
        return 'secondary';
      case 'Rejected':
        return 'destructive';
    }
  }
  
  const getPriorityBadge = (rank: number) => {
    if (rank <= 3) {
      return <Badge variant="destructive">#{rank}</Badge>;
    } else if (rank <= 6) {
      return <Badge variant="secondary">#{rank}</Badge>;
    }
    return <Badge variant="outline">#{rank}</Badge>;
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{translations.requestid}</TableHead>
          <TableHead>{translations.citizenname}</TableHead>
          <TableHead>{translations.age}</TableHead>
          <TableHead>{translations.priorityrank}</TableHead>
          <TableHead>{translations.service}</TableHead>
          <TableHead>{translations.date}</TableHead>
          <TableHead>{translations.status}</TableHead>
          <TableHead className="text-right">{translations.actions}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request, index) => (
          <TableRow key={request.id}>
            <TableCell className="font-medium">{request.id}</TableCell>
            <TableCell>{request.citizenName}</TableCell>
            <TableCell>{request.age}</TableCell>
            <TableCell>
              {getPriorityBadge(index + 1)}
            </TableCell>
            <TableCell>{request.service}</TableCell>
            <TableCell>{request.date}</TableCell>
            <TableCell>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="w-28 justify-between">
                            <Badge variant={getStatusVariant(request.status)} className="w-full justify-center">{request.status}</Badge>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleStatusChange(request.id, 'Approved')} disabled={request.status === 'Approved'}>
                            <Check className="mr-2 h-4 w-4"/> Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(request.id, 'Pending')} disabled={request.status === 'Pending'}>
                            <Clock className="mr-2 h-4 w-4"/> Mark as Pending
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(request.id, 'Rejected')} disabled={request.status === 'Rejected'}>
                            <X className="mr-2 h-4 w-4"/> Reject
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </TableCell>
            <TableCell className="text-right">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-destructive"/>
                            <span className="sr-only">{translations.remove}</span>
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>{translations.areyousure}</AlertDialogTitle>
                        <AlertDialogDescription>
                            {translations.areyousure_desc.replace('{citizenName}', request.citizenName)}
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>{translations.cancel}</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleRemove(request.id)} className="bg-destructive hover:bg-destructive/90">
                            {translations.remove}
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </TableCell>
          </TableRow>
        ))}
         {requests.length === 0 && (
            <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground">
                    No service requests or appointments found.
                </TableCell>
            </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
