<<<<<<< HEAD
import { collection, getDocs, addDoc, query, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

export const academicService = {
  getStudents: async () => {
    const querySnapshot = await getDocs(collection(db, 'students'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  getEvents: async () => {
    const querySnapshot = await getDocs(collection(db, 'events'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  subscribeToEvents: (callback: (events: any[]) => void) => {
    const q = query(collection(db, 'events'));
    return onSnapshot(q, (querySnapshot) => {
      const events = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(events);
    });
  },

  subscribeToAttendance: (facultyId: string, callback: (data: any[]) => void) => {
    const q = query(collection(db, 'attendance')); // In reality, filter by facultyId
    return onSnapshot(q, (querySnapshot) => {
      callback(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  },

  subscribeToMarks: (studentId: string, callback: (data: any[]) => void) => {
    const q = query(collection(db, 'marks')); // In reality, filter by studentId
    return onSnapshot(q, (querySnapshot) => {
      callback(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  },

  submitProposal: async (proposal: any) => {
    return await addDoc(collection(db, 'events'), {
      ...proposal,
      status: 'Pending',
      createdAt: new Date().toISOString()
    });
  },

  updateEventStatus: async (eventId: string, status: string) => {
    const eventRef = doc(db, 'events', eventId);
    await updateDoc(eventRef, { status });
  },

  generateSeating: async (config: any) => {
    // For now, keep it as a placeholder but could be saved to firestore
    const seatingRef = await addDoc(collection(db, 'seating'), {
      ...config,
      createdAt: new Date().toISOString()
    });
    return { success: true, allocationId: seatingRef.id };
  }
};

=======
import { Role, User } from '../constants/roles';

// Mock API service
export const academicService = {
  getStudents: async () => {
    return [
      { id: 'S001', name: 'Alice Johnson', dept: 'CS', year: '3rd' },
      { id: 'S002', name: 'Bob Smith', dept: 'EC', year: '2nd' },
      { id: 'S003', name: 'Charlie Brown', dept: 'ME', year: '4th' },
    ];
  },

  getEvents: async () => {
    return [
      { id: 1, title: 'Tech Symposium', club: 'Coding Club', date: '2024-04-15', status: 'Pending' },
      { id: 2, title: 'Sports Meet', club: 'Sports Council', date: '2024-05-10', status: 'Approved' },
    ];
  },

  submitProposal: async (proposal: any) => {
    console.log('Submitting proposal:', proposal);
    return { success: true };
  },

  generateSeating: async (config: any) => {
    console.log('Generating seating with config:', config);
    return { success: true, allocationId: 'AL-9922' };
  }
};
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
