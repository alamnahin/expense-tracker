'use client';

import { useState } from "react";
import { useRevenue } from "@/hooks/use-revenue";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { format } from 'date-fns';
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { FinancialRecordForm, FinancialRecordFormValues } from "@/components/financial-record-form";
import { addRevenue, updateRevenue, deleteRevenue } from "@/lib/firestore-actions";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import type { Revenue } from "@/lib/types";
import { DeleteConfirmationDialog } from "@/components/delete-confirmation-dialog";

export default function RevenuePage() {
  const { user } = useAuth();
  const { revenue, loading } = useRevenue();
  const { toast } = useToast();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<Revenue | null>(null);
  const [recordToDelete, setRecordToDelete] = useState<Revenue | null>(null);


  const handleAdd = () => {
    setSelectedRecord(null);
    setIsFormOpen(true);
  };

  const handleEdit = (record: Revenue) => {
    setSelectedRecord(record);
    setIsFormOpen(true);
  };

  const handleDelete = (record: Revenue) => {
    setRecordToDelete(record);
    setIsDeleteDialogOpen(true);
  };

  const handleFormSubmit = async (values: FinancialRecordFormValues) => {
    if (!user) {
      toast({ variant: "destructive", title: "Error", description: "You must be logged in." });
      return;
    }

    try {
      if (selectedRecord) {
        await updateRevenue(user.uid, selectedRecord.id, values);
        toast({ title: "Success", description: "Revenue record updated." });
      } else {
        await addRevenue(user.uid, values);
        toast({ title: "Success", description: "Revenue record added." });
      }
      setIsFormOpen(false);
      setSelectedRecord(null);
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Something went wrong." });
    }
  };

  const confirmDelete = async () => {
    if (!user || !recordToDelete) {
      toast({ variant: "destructive", title: "Error", description: "Could not delete record." });
      return;
    }
    try {
      await deleteRevenue(user.uid, recordToDelete.id);
      toast({ title: "Success", description: "Revenue record deleted." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to delete record." });
    } finally {
      setIsDeleteDialogOpen(false);
      setRecordToDelete(null);
    }
  }


  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Revenue</h1>
        <Button onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Revenue
        </Button>
      </div>

      <FinancialRecordForm
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleFormSubmit}
        initialValues={selectedRecord}
        type="Revenue"
      />

      <DeleteConfirmationDialog 
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
        itemDescription={recordToDelete?.description || 'this item'}
      />

      <Card>
        <CardHeader>
          <CardTitle>All Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                 Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                  </TableRow>
                ))
              ) : (
                revenue.map((rev, index) => (
                  <motion.tr
                    key={rev.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="hover:bg-muted/50"
                  >
                    <TableCell>{format(rev.date, 'MMM d, yyyy')}</TableCell>
                    <TableCell className="font-medium">{rev.description}</TableCell>
                    <TableCell>{rev.category}</TableCell>
                    <TableCell className="text-right">{formatCurrency(rev.amount)}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(rev)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(rev)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
