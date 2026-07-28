/**
 * A software company records daily employee attendance.
 * Every attendance record stores the employee's ID, employee name, date, check-in time, check-out time,
 * total working hours, and whether the employee was present on that day.
 *
 * Task:
 * 1. Define a proper type for the attendance information.
 * 2. Implement a type that you defined on 3 attendance data.
 *
 * display the attendance data using console.log.
 */

type attendance = {
  employeeId: string;
  employeeName: string;
  date: Date;
  checkIn: string | null;
  checkOut: string | null;
  workingHours: number;
  present: boolean;
};

const attendance1: attendance = {
  employeeId: `121212`,
  employeeName: `Udin`,
  date: new Date("2026-07-24"),
  checkIn: `07.00`,
  checkOut: `15.00`,
  workingHours: 9,
  present: true,
};

const attendance2: attendance = {
  employeeId: `131313`,
  employeeName: `ara`,
  date: new Date("2026-07-08"),
  checkIn: `07.00`,
  checkOut: `15.00`,
  workingHours: 9,
  present: true,
};

const attendance3: attendance = {
  employeeId: `141414`,
  employeeName: `Udin`,
  date: new Date("2026-07-24"),
  checkIn: null,
  checkOut: null,
  workingHours: 0,
  present: false,
};

console.log(`Employee ID: ${attendance1.employeeId} `);
console.log(`Employee Name: ${attendance1.employeeName} `);
console.log(`date: ${attendance1.date} `);
console.log(`Check-in Time: ${attendance1.checkIn}`);
console.log(`Check-out Time: ${attendance1.checkOut}`);
console.log(`Working Hours: ${attendance1.workingHours}`);
console.log(`Present Status: ${attendance1.present} `);

console.log(`Employee ID: ${attendance2.employeeId} `);
console.log(`Employee Name: ${attendance2.employeeName} `);
console.log(`date: ${attendance2.date} `);
console.log(`Check-in Time: ${attendance2.checkIn}`);
console.log(`Check-out Time: ${attendance2.checkOut}`);
console.log(`Working Hours: ${attendance2.workingHours}`);
console.log(`Present Status: ${attendance2.present} `);

console.log(`Employee ID: ${attendance3.employeeId} `);
console.log(`Employee Name: ${attendance3.employeeName} `);
console.log(`date: ${attendance3.date} `);
console.log(`Check-in Time: ${attendance3.checkIn}`);
console.log(`Check-out Time: ${attendance3.checkOut}`);
console.log(`Working Hours: ${attendance3.workingHours}`);
console.log(`Present Status: ${attendance3.present} `);
