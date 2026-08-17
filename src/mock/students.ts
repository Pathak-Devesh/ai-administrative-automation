import type { Student } from '@/types';

export const mockStudents: Student[] = [
  { id: 's1',  name: 'Aanya Sharma',     email: 'aanya.sharma@college.edu',     cgpa: 9.4, branch: 'CSE', year: 3, backlogs: 0, rollNo: 'CS21001' },
  { id: 's2',  name: 'Rohan Mehta',      email: 'rohan.mehta@college.edu',      cgpa: 9.1, branch: 'AI',  year: 3, backlogs: 0, rollNo: 'AI21002' },
  { id: 's3',  name: 'Priya Nair',       email: 'priya.nair@college.edu',       cgpa: 8.7, branch: 'CSE', year: 3, backlogs: 0, rollNo: 'CS21003' },
  { id: 's4',  name: 'Vikram Singh',     email: 'vikram.singh@college.edu',     cgpa: 9.2, branch: 'AI',  year: 3, backlogs: 0, rollNo: 'AI21004' },
  { id: 's5',  name: 'Sneha Iyer',       email: 'sneha.iyer@college.edu',       cgpa: 7.9, branch: 'CSE', year: 3, backlogs: 1, rollNo: 'CS21005' },
  { id: 's6',  name: 'Arjun Reddy',      email: 'arjun.reddy@college.edu',      cgpa: 9.6, branch: 'CSE', year: 3, backlogs: 0, rollNo: 'CS21006' },
  { id: 's7',  name: 'Meera Krishnan',   email: 'meera.krishnan@college.edu',   cgpa: 8.2, branch: 'AI',  year: 3, backlogs: 0, rollNo: 'AI21007' },
  { id: 's8',  name: 'Dev Patel',        email: 'dev.patel@college.edu',        cgpa: 9.0, branch: 'CSE', year: 3, backlogs: 0, rollNo: 'CS21008' },
  { id: 's9',  name: 'Lavanya Rao',      email: 'lavanya.rao@college.edu',      cgpa: 8.5, branch: 'AI',  year: 3, backlogs: 0, rollNo: 'AI21009' },
  { id: 's10', name: 'Kiran Bose',       email: 'kiran.bose@college.edu',       cgpa: 7.6, branch: 'CSE', year: 3, backlogs: 2, rollNo: 'CS21010' },
  { id: 's11', name: 'Tanvi Joshi',      email: 'tanvi.joshi@college.edu',      cgpa: 9.3, branch: 'AI',  year: 3, backlogs: 0, rollNo: 'AI21011' },
  { id: 's12', name: 'Siddharth Kumar',  email: 'siddharth.kumar@college.edu',  cgpa: 8.8, branch: 'CSE', year: 3, backlogs: 0, rollNo: 'CS21012' },
  { id: 's13', name: 'Nisha Gupta',      email: 'nisha.gupta@college.edu',      cgpa: 9.5, branch: 'CSE', year: 3, backlogs: 0, rollNo: 'CS21013' },
  { id: 's14', name: 'Aditya Verma',     email: 'aditya.verma@college.edu',     cgpa: 8.0, branch: 'AI',  year: 3, backlogs: 1, rollNo: 'AI21014' },
  { id: 's15', name: 'Pooja Desai',      email: 'pooja.desai@college.edu',      cgpa: 9.1, branch: 'AI',  year: 3, backlogs: 0, rollNo: 'AI21015' },
];

/** Returns students filtered by CGPA and branch — mock version of what AI would do */
export const filterStudents = (
  students: Student[],
  minCgpa: number,
  branches: string[],
  maxBacklogs = 0
): Student[] => {
  return students.filter(
    (s) =>
      s.cgpa >= minCgpa &&
      branches.includes(s.branch) &&
      s.backlogs <= maxBacklogs
  );
};
