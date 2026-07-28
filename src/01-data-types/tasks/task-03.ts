/**
 * SMK Telkom Malang is developing a new Student Information System.
 * Before students can use the system, the administrator must record each student's basic information.
 * Every student has a unique student ID, a full name, an age, and a status indicating whether they are currently an active student.
 *
 * Task:
 * 1. Define a proper type for the student information.
 * 2. Implement a type that you defined on 3 students data.
 *
 * display the student data using console.log.
 */

type student = {
  studentId: string;
  fullName: string;
  age: number;
  activeStudent: boolean;
};

const studentZahira: student = {
  studentId: `1001`,
  fullName: `Zahira Khansa`,
  age: 30,
  activeStudent: true,
};

const studentArace: student = {
  studentId: `1002`,
  fullName: `Arace ganteng`,
  age: 100,
  activeStudent: true,
};

const studentTazkia: student = {
  studentId: `1003`,
  fullName: `Tazkia Arema`,
  age: 1001,
  activeStudent: false,
};

console.log(`Student ID: ${studentZahira.studentId}`);
console.log(`Full Name: ${studentZahira.fullName}`);
console.log(`age: ${studentZahira.age}`);
console.log(`active student status: ${studentZahira.activeStudent}`);

console.log(`Student ID: ${studentArace.studentId}`);
console.log(`Full Name: ${studentArace.fullName}`);
console.log(`age: ${studentArace.age}`);
console.log(`active student status: ${studentArace.activeStudent}`);

console.log(`Student ID: ${studentTazkia.studentId}`);
console.log(`Full Name: ${studentTazkia.fullName}`);
console.log(`age: ${studentTazkia.age}`);
console.log(`active student status: ${studentTazkia.activeStudent}`);
