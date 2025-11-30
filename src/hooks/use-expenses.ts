'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from './use-auth';
import type { Expense } from '@/lib/types';

export function useExpenses() {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setExpenses([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'users', user.uid, 'expenses'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const userExpenses: Expense[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        userExpenses.push({
          id: doc.id,
          description: data.description,
          amount: data.amount,
          category: data.category,
          date: (data.date as Timestamp).toDate(),
        });
      });
      setExpenses(userExpenses);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching expenses:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { expenses, loading };
}
