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
