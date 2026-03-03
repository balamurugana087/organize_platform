import { Type } from '@google/genai';

export interface Student {
  id: string;
  name: string;
  department: string;
}

export interface Room {
  id: string;
  rows: number;
  columns: number;
}

export interface Assignment {
  studentId: string;
  name: string;
  department: string;
  roomId: string;
  row: number;
  col: number;
}

export interface SeatingResult {
  assignments: Assignment[];
  violations: number;
}

/**
 * Seeded random number generator
 */
function createSeededRandom(seed: number) {
  let s = seed;
  return function() {
    const x = Math.sin(s++) * 10000;
    return x - Math.floor(x);
  };
}

/**
 * Seeded shuffle algorithm
 */
function seededShuffle<T>(array: T[], seed: number): T[] {
  const arr = [...array];
  const random = createSeededRandom(seed);

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

/**
 * Group students by department
 */
function groupByDepartment(students: Student[]): Record<string, Student[]> {
  const deptMap: Record<string, Student[]> = {};
  for (const student of students) {
    if (!deptMap[student.department]) {
      deptMap[student.department] = [];
    }
    deptMap[student.department].push(student);
  }
  return deptMap;
}

/**
 * Interleave departments to minimize clustering (Greedy approach)
 */
function interleaveDepartments(deptMap: Record<string, Student[]>): Student[] {
  const heap: { dept: string; students: Student[] }[] = [];

  for (const [dept, students] of Object.entries(deptMap)) {
    heap.push({ dept, students: [...students] });
  }

  const result: Student[] = [];
  let prevDept: string | null = null;

  while (heap.length > 0) {
    // Sort by remaining students (descending)
    heap.sort((a, b) => b.students.length - a.students.length);

    let chosenIndex = 0;

    // Avoid same department consecutively if possible
    if (prevDept && heap.length > 1 && heap[0].dept === prevDept) {
      chosenIndex = 1;
    }

    const chosen = heap[chosenIndex];
    const student = chosen.students.shift();
    if (student) {
      result.push(student);
      prevDept = chosen.dept;
    }

    if (chosen.students.length === 0) {
      heap.splice(chosenIndex, 1);
    }
  }

  return result;
}

/**
 * Generate checkerboard seat order
 */
function generateSeatOrder(rooms: Room[]) {
  const groupA: { roomId: string; row: number; col: number }[] = [];
  const groupB: { roomId: string; row: number; col: number }[] = [];

  for (const room of rooms) {
    for (let r = 0; r < room.rows; r++) {
      for (let c = 0; c < room.columns; c++) {
        const seat = { roomId: room.id, row: r, col: c };
        if ((r + c) % 2 === 0) {
          groupA.push(seat);
        } else {
          groupB.push(seat);
        }
      }
    }
  }

  return [...groupA, ...groupB];
}

/**
 * Count adjacency violations (same department in adjacent seats)
 */
function countAdjacencyViolations(assignments: Assignment[]): number {
  let violations = 0;
  const seatMap: Record<string, Assignment> = {};

  for (const a of assignments) {
    const key = `${a.roomId}-${a.row}-${a.col}`;
    seatMap[key] = a;
  }

  const directions = [
    [0, 1], // right
    [1, 0], // down
  ];

  for (const a of assignments) {
    for (const [dr, dc] of directions) {
      const neighborKey = `${a.roomId}-${a.row + dr}-${a.col + dc}`;
      const neighbor = seatMap[neighborKey];

      if (neighbor && neighbor.department === a.department) {
        violations++;
      }
    }
  }

  return violations;
}

/**
 * Main function to generate seating
 */
export function generateSeating(
  students: Student[],
  rooms: Room[],
  seed: number = 1
): SeatingResult {
  const totalStudents = students.length;
  const totalCapacity = rooms.reduce((sum, room) => sum + room.rows * room.columns, 0);

  if (totalStudents > totalCapacity) {
    throw new Error("INSUFFICIENT_CAPACITY");
  }

  if (totalStudents === 0) {
    return { assignments: [], violations: 0 };
  }

  // Step 1: Group by department
  const deptMap = groupByDepartment(students);

  // Step 2: Shuffle within each department
  let deptIndex = 0;
  for (const dept in deptMap) {
    deptMap[dept] = seededShuffle(deptMap[dept], seed + deptIndex);
    deptIndex++;
  }

  // Step 3: Interleave departments
  const orderedStudents = interleaveDepartments(deptMap);

  // Step 4: Generate seat order
  const seats = generateSeatOrder(rooms);

  // Step 5: Assign seats
  const assignments: Assignment[] = [];

  for (let i = 0; i < orderedStudents.length; i++) {
    const student = orderedStudents[i];
    const seat = seats[i];

    assignments.push({
      studentId: student.id,
      name: student.name,
      department: student.department,
      roomId: seat.roomId,
      row: seat.row,
      col: seat.col,
    });
  }

  // Step 6: Validate adjacency
  const violations = countAdjacencyViolations(assignments);

  return {
    assignments,
    violations,
  };
}
