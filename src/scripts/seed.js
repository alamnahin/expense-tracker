require('dotenv').config({ path: '.env.local' });
const { initializeApp, getApps, getApp } = require('firebase/app');
const { getFirestore, collection, writeBatch, doc } = require('firebase/firestore');
const { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } = require('firebase/auth');
const { MOCK_REVENUE, MOCK_EXPENSES, MOCK_APPOINTMENTS } = require('../lib/placeholder-data');

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const db = getFirestore(app);
const auth = getAuth(app);

const TEST_USER_EMAIL = 'user@test.com';
const TEST_USER_PASSWORD = 'password';

async function getTestUser() {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, TEST_USER_EMAIL, TEST_USER_PASSWORD);
    console.log('Logged in as existing test user.');
    return userCredential.user;
  } catch (error) {
    if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
      console.log('Test user not found, creating a new one...');
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, TEST_USER_EMAIL, TEST_USER_PASSWORD);
        console.log('Created new test user.');
        return userCredential.user;
      } catch (creationError) {
        console.error('Error creating test user:', creationError);
        throw creationError;
      }
    } else {
      console.error('Error signing in test user:', error);
      throw error;
    }
  }
}


async function seedData(userId) {
  const batch = writeBatch(db);

  // Seed Revenue
  const revenueCol = collection(db, 'users', userId, 'revenue');
  MOCK_REVENUE.forEach((item) => {
    const docRef = doc(revenueCol);
    batch.set(docRef, item);
  });
  console.log(`Seeding ${MOCK_REVENUE.length} revenue records...`);

  // Seed Expenses
  const expensesCol = collection(db, 'users', userId, 'expenses');
  MOCK_EXPENSES.forEach((item) => {
    const docRef = doc(expensesCol);
    batch.set(docRef, item);
  });
  console.log(`Seeding ${MOCK_EXPENSES.length} expense records...`);
  
  // Seed Appointments
  const appointmentsCol = collection(db, 'users', userId, 'appointments');
  MOCK_APPOINTMENTS.forEach((item) => {
    const docRef = doc(appointmentsCol);
    batch.set(docRef, item);
  });
  console.log(`Seeding ${MOCK_APPOINTMENTS.length} appointment records...`);

  await batch.commit();
  console.log('Data seeding complete.');
}

async function main() {
  try {
    const user = await getTestUser();
    if (user) {
      await seedData(user.uid);
    }
  } catch (e) {
    console.error('An error occurred during the seeding process:', e);
    process.exit(1);
  }
  process.exit(0);
}

main();
