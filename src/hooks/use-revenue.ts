'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from './use-auth';
import type { Revenue } from '@/lib/types';

export function useRevenue() {
  const { user } = useAuth();
  const [revenue, setRevenue] = useState<Revenue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRevenue([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'users', user.uid, 'revenue'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const userRevenue: Revenue[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        userRevenue.push({
          id: doc.id,
          description: data.description,
          amount: data.amount,
          category: data.category,
          date: (data.date as Timestamp).toDate(),
        });
      });
      setRevenue(userRevenue);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching revenue:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { revenue, loading };
}
