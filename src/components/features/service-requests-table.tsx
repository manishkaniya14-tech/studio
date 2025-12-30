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
import { Badge } from "@/components/ui/badge";
import { adminRequests, type ServiceRequest } from "@/lib/data";

export default function ServiceRequestsTable() {
  const [requests, setRequests] = React.useState<ServiceRequest[]>([]);

  React.useEffect(() => {
    // Sort requests: senior citizens first, then by date
    const sortedRequests = [...adminRequests].sort((a, b) => {
      if (a.isSenior && !b.isSenior) return -1;
      if (!a.isSenior && b.isSenior) return 1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
    setRequests(sortedRequests);
  }, []);
  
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

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request ID</TableHead>
          <TableHead>Citizen Name</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Service</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request) => (
          <TableRow key={request.id} className={request.isSenior ? 'bg-primary/5' : ''}>
            <TableCell className="font-medium">{request.id}</TableCell>
            <TableCell>{request.citizenName}</TableCell>
            <TableCell>
              {request.isSenior ? (
                <Badge variant="destructive">High</Badge>
              ) : (
                <Badge variant="outline">Normal</Badge>
              )}
            </TableCell>
            <TableCell>{request.service}</TableCell>
            <TableCell>{request.date}</TableCell>
            <TableCell>
              <Badge variant={getStatusVariant(request.status)}>{request.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
