/**
 * An online learning platform allows students to register for programming courses.
 * Every registration stores information about both the student and the selected course.
 * Student information includes student ID, full name, and grade level.
 * Course information includes the course ID, course title, instructor name,
 * and total learning hours. Finally, the registration also records the registration date and whether the payment has been completed.
 *
 * Task:
 * 1. Define a proper type for the registration information.
 * 2. Implement a type that you defined on 3 registration data.
 *
 * display the registration data using console.log.
 */

type student = {
  studentId: string;
  fullName: string;
  gradeLevel: string;
};

type course = {
  courseId: string;
  courseTitle: string;
  instructorName: string;
  totalHours: number;
};

type registration = {
  student: student;
  course: course;
  registrationDate: Date;
  paymentStatus: boolean;
};

const registration1: registration = {
  student: {
    studentId: `111`,
    fullName: `Naurah Lubnaa`,
    gradeLevel: `3`,
  },
  course: {
    courseId: `12`,
    courseTitle: `Basic Math`,
    instructorName: `Miss Ara`,
    totalHours: 2,
  },

  registrationDate: new Date(`2026-07-24`),
  paymentStatus: true,
};

const registration2: registration = {
  student: {
    studentId: `222`,
    fullName: `Keola Mahatma`,
    gradeLevel: `4`,
  },
  course: {
    courseId: `10`,
    courseTitle: `Basic English`,
    instructorName: `Miss Okka`,
    totalHours: 1.5,
  },

  registrationDate: new Date(`2026-07-08`),
  paymentStatus: false,
};

const registration3: registration = {
  student: {
    studentId: `333`,
    fullName: `Fatty Lintank`,
    gradeLevel: `17`,
  },
  course: {
    courseId: `12`,
    courseTitle: `Basic Jerman`,
    instructorName: `Miss Prabu`,
    totalHours: 16,
  },

  registrationDate: new Date(`2026-07-29`),
  paymentStatus: true,
};

console.log(`Student ID: {registration1.studentId}`);
console.log(`Full Name: {registration1.fullName}`);
console.log(`Grade Level: {registration1.courseId}`);
console.log(`Grade Level: {registration1.courseTitle`);
console.log(`Grade Level: {registration1.instructorName}`);
console.log(`Grade Level: {registration1.totalHours}`);
console.log(`Grade Level: {registration1.registrationDate}`);
console.log(`Grade Level: {registration1.paymentStatus}`);

console.log(`Student ID: {registration2.studentId}`);
console.log(`Full Name: {registration2.fullName}`);
console.log(`Grade Level: {registration2.courseId}`);
console.log(`Grade Level: {registration2.courseTitle`);
console.log(`Grade Level: {registration2.instructorName}`);
console.log(`Grade Level: {registration2.totalHours}`);
console.log(`Grade Level: {registration2.registrationDate}`);
console.log(`Grade Level: {registration2.paymentStatus}`);

console.log(`Student ID: {registration3.studentId}`);
console.log(`Full Name: {registration3.fullName}`);
console.log(`Grade Level: {registration3.courseId}`);
console.log(`Grade Level: {registration3.courseTitle`);
console.log(`Grade Level: {registration3.instructorName}`);
console.log(`Grade Level: {registration3.totalHours}`);
console.log(`Grade Level: {registration3.registrationDate}`);
console.log(`Grade Level: {registration3.paymentStatus}`);
