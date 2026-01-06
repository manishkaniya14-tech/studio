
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
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { branches, type Branch } from "@/lib/data";
import { Edit, Save, ArrowLeft, X, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";

const emptyBranch: Omit<Branch, 'id' | 'busyHours'> = {
  name: "",
  address: "",
  ifsc: "",
  phone: "",
};

export default function AdminBranchesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { translations } = useLanguage();
  // We use a state to force a re-render when the data in `data.ts` changes.
  const [_, setForceRender] = React.useState(0);
  const [editingBranchId, setEditingBranchId] = React.useState<string | null>(null);
  const [editedBranch, setEditedBranch] = React.useState<Branch | null>(null);
  const [newBranch, setNewBranch] = React.useState(emptyBranch);
  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);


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
    
    const branchIndex = branches.findIndex(b => b.id === editedBranch.id);
    if(branchIndex !== -1) {
        branches[branchIndex] = editedBranch;
    }

    setEditingBranchId(null);
    setEditedBranch(null);
    setForceRender(val => val + 1); // Force re-render
    toast({
        title: translations.branchupdated,
        description: translations.branchupdated_desc.replace('{branchName}', editedBranch.name),
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof Branch) => {
    if (!editedBranch) return;
    setEditedBranch({
      ...editedBranch,
      [field]: e.target.value,
    });
  };
  
  const handleNewBranchInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof typeof newBranch) => {
    setNewBranch({
        ...newBranch,
        [field]: e.target.value,
    });
  };

  const handleAddNewBranch = () => {
    const newId = `branch-${Date.now()}`;
    const newBranchWithId: Branch = {
        ...newBranch,
        id: newId,
        // Add default busy hours for the new branch
        busyHours: [
            { hour: '9 AM', level: 10 },
            { hour: '10 AM', level: 20 },
            { hour: '11 AM', level: 30 },
            { hour: '12 PM', level: 40 },
            { hour: '1 PM', level: 50 },
            { hour: '2 PM', level: 40 },
            { hour: '3 PM', level: 30 },
            { hour: '4 PM', level: 20 },
        ]
    };
    branches.push(newBranchWithId);
    setForceRender(val => val + 1); // Force re-render
    toast({
        title: translations.branchadded,
        description: translations.branchadded_desc.replace('{branchName}', newBranch.name),
    });
    setNewBranch(emptyBranch); // Reset form
    setIsAddDialogOpen(false); // Close dialog
  };

  return (
    <div className="min-h-screen bg-transparent">
      <header className="bg-background border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold font-headline">{translations.managebranches}</h1>
        <Button variant="ghost" onClick={() => router.push('/admin/dashboard')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          {translations.backtodashboard}
        </Button>
      </header>
      <main className="p-4 sm:p-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>{translations.branchinfo}</CardTitle>
              <CardDescription>
                {translations.branchinfo_desc}
              </CardDescription>
            </div>
            <div className="flex gap-2">
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4"/>
                            {translations.addnewbranch}
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{translations.addnewbranch}</DialogTitle>
                            <DialogDescription>
                                {translations.addnewbranch_desc}
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="new-name" className="text-right">{translations.name}</Label>
                                <Input id="new-name" value={newBranch.name} onChange={e => handleNewBranchInputChange(e, 'name')} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="new-address" className="text-right">{translations.address}</Label>
                                <Input id="new-address" value={newBranch.address} onChange={e => handleNewBranchInputChange(e, 'address')} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="new-ifsc" className="text-right">{translations.ifsc}</Label>
                                <Input id="new-ifsc" value={newBranch.ifsc} onChange={e => handleNewBranchInputChange(e, 'ifsc')} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="new-phone" className="text-right">{translations.phone}</Label>
                                <Input id="new-phone" value={newBranch.phone} onChange={e => handleNewBranchInputChange(e, 'phone')} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="secondary">{translations.cancel}</Button>
                            </DialogClose>
                            <Button type="button" onClick={handleAddNewBranch}>{translations.addbranch}</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[20%]">{translations.name}</TableHead>
                  <TableHead className="w-[30%]">{translations.address}</TableHead>
                  <TableHead>{translations.ifsc}</TableHead>
                  <TableHead>{translations.phone}</TableHead>
                  <TableHead className="text-right">{translations.actions}</TableHead>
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
