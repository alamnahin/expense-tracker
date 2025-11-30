'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from './use-auth';
import type { Appointment } from '@/lib/types';

export function useAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setAppointments([]);
      setLoading(false);
      return;
    };

    const q = query(collection(db, 'users', user.uid, 'appointments'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const userAppointments: Appointment[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        userAppointments.push({
          id: doc.id,
          title: data.title,
          client: data.client,
          start: (data.start as Timestamp).toDate(),
          end: (data.end as Timestamp).toDate(),
        });
      });
      setAppointments(userAppointments);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching appointments:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { appointments, loading };
}
