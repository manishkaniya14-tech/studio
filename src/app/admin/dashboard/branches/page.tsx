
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { branches as initialBranches, type Branch } from "@/lib/data";
import { Edit, Save, ArrowLeft, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function AdminBranchesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [branches, setBranches] = React.useState<Branch[]>(initialBranches);
  const [editingBranchId, setEditingBranchId] = React.useState<string | null>(null);
  const [editedBranch, setEditedBranch] = React.useState<Branch | null>(null);

  const handleEdit = (branch: Branch) => {
    setEditingBranchId(branch.id);
    setEditedBranch({ ...branch });
  };

  const handleCancel = () => {
    setEditingBranchId(null);
    setEditedBranch(null);
  };

  const handleSave = () => {
    if (!editedBranch) return;

    setBranches(branches.map(b => (b.id === editedBranch.id ? editedBranch : b)));
    setEditingBranchId(null);
    setEditedBranch(null);
    toast({
        title: "Branch Updated",
        description: `Details for ${editedBranch.name} have been saved.`,
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof Branch) => {
    if (!editedBranch) return;
    setEditedBranch({
      ...editedBranch,
      [field]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-secondary/50">
      <header className="bg-background border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold font-headline">Manage Branches</h1>
        <Button variant="ghost" onClick={() => router.push('/admin/dashboard')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
      </header>
      <main className="p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Branch Information</CardTitle>
            <CardDescription>
              Click "Edit" to modify branch details. Changes are not persisted in this demo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[20%]">Name</TableHead>
                  <TableHead className="w-[30%]">Address</TableHead>
                  <TableHead>IFSC</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {branches.map((branch) => (
                  <TableRow key={branch.id}>
                    {editingBranchId === branch.id && editedBranch ? (
                      <>
                        <TableCell>
                          <Input value={editedBranch.name} onChange={e => handleInputChange(e, 'name')} />
                        </TableCell>
                        <TableCell>
                          <Input value={editedBranch.address} onChange={e => handleInputChange(e, 'address')} />
                        </TableCell>
                        <TableCell>
                          <Input value={editedBranch.ifsc} onChange={e => handleInputChange(e, 'ifsc')} />
                        </TableCell>
                        <TableCell>
                          <Input value={editedBranch.phone} onChange={e => handleInputChange(e, 'phone')} />
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button size="icon" variant="ghost" onClick={handleSave}><Save className="h-4 w-4 text-primary"/></Button>
                          <Button size="icon" variant="ghost" onClick={handleCancel}><X className="h-4 w-4 text-destructive"/></Button>
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell>{branch.name}</TableCell>
                        <TableCell>{branch.address}</TableCell>
                        <TableCell>{branch.ifsc}</TableCell>
                        <TableCell>{branch.phone}</TableCell>
                        <TableCell className="text-right">
                          <Button size="icon" variant="ghost" onClick={() => handleEdit(branch)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
