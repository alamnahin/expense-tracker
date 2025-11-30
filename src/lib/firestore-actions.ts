'use client';

import { collection, doc, addDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export type FinancialRecordData = {
  description: string;
  amount: number;
  date: Date;
  category: string;
};

// Revenue Actions
export const addRevenue = (uid: string, data: FinancialRecordData) => {
  const revenueCollection = collection(db, 'users', uid, 'revenue');
  return addDoc(revenueCollection, { ...data, createdAt: serverTimestamp() });
};

export const updateRevenue = (uid: string, docId: string, data: Partial<FinancialRecordData>) => {
  const revenueDoc = doc(db, 'users', uid, 'revenue', docId);
  return updateDoc(revenueDoc, { ...data, updatedAt: serverTimestamp() });
};

export const deleteRevenue = (uid: string, docId: string) => {
  const revenueDoc = doc(db, 'users', uid, 'revenue', docId);
  return deleteDoc(revenueDoc);
};

// Expense Actions
export const addExpense = (uid: string, data: FinancialRecordData) => {
    const expenseCollection = collection(db, 'users', uid, 'expenses');
    return addDoc(expenseCollection, { ...data, createdAt: serverTimestamp() });
  };
  
  export const updateExpense = (uid: string, docId: string, data: Partial<FinancialRecordData>) => {
    const expenseDoc = doc(db, 'users', uid, 'expenses', docId);
    return updateDoc(expenseDoc, { ...data, updatedAt: serverTimestamp() });
  };
  
  export const deleteExpense = (uid: string, docId: string) => {
    const expenseDoc = doc(db, 'users', uid, 'expenses', docId);
    return deleteDoc(expenseDoc);
  };
