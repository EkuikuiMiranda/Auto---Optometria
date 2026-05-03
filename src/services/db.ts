import { collection, query, where, orderBy, getDocs, addDoc, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { TestResult } from '@/types';

export async function getUserTests(userId: string) {
  try {
    const testsRef = collection(db, 'tests');
    const q = query(
      testsRef, 
      where('userId', '==', userId), 
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TestResult));
  } catch (error) {
    console.error("Error fetching user tests:", error);
    return [];
  }
}

export async function saveTestResult(testData: Omit<TestResult, 'id'>) {
  try {
    const testsRef = collection(db, 'tests');
    const docRef = await addDoc(testsRef, testData);
    return docRef.id;
  } catch (error) {
    console.error("Error saving test result:", error);
    throw error;
  }
}
