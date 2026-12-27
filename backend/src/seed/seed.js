/*
|--------------------------------------------------------------------------
| Sample Data Seeder
|--------------------------------------------------------------------------
| Loads demo data for every module: users for all roles, departments,
| courses, subjects, faculty, students, timetables, attendance, exams,
| results, fees (with payments in every state) and announcements.
|
|   npm run seed             → only runs on an empty database
|   npm run seed -- --reset  → DELETES all app data first, then seeds
|
| Every seeded account uses SEED_PASSWORD from backend/.env (set it before seeding).
*/

import dotenv from "dotenv";
import mongoose from "mongoose";

import User from "../models/User.js";
import Department from "../models/Department.js";
import Course from "../models/Course.js";
import Subject from "../models/Subject.js";
import Faculty from "../models/Faculty.js";
import Student from "../models/Student.js";
import Timetable from "../models/Timetable.js";
import Attendance from "../models/Attendance.js";
import AttendanceRecord from "../models/AttendanceRecord.js";
import Exam from "../models/Exam.js";
import ExamResult from "../models/ExamResult.js";
import FeeStructure from "../models/FeeStructure.js";
import StudentFee from "../models/StudentFee.js";
import Announcement from "../models/Announcement.js";

import PAYMENT_STATUS from "../constants/paymentStatus.js";
import { computeFeeTotals } from "../services/student-fee/studentFee.amounts.js";

dotenv.config();

const PASSWORD = process.env.SEED_PASSWORD;
if (!PASSWORD) throw new Error("Set SEED_PASSWORD in backend/.env before seeding");
const RESET = process.argv.includes("--reset");

const ALL_MODELS = [
  User, Department, Course, Subject, Faculty, Student, Timetable,
  Attendance, AttendanceRecord, Exam, ExamResult, FeeStructure,
  StudentFee, Announcement,
];

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

// Deterministic random numbers so every run produces the same data
let rngState = 42;
const random = () => {
  rngState = (rngState * 1664525 + 1013904223) % 4294967296;
  return rngState / 4294967296;
};

const DAY_MS = 24 * 60 * 60 * 1000;

const todayUtc = () => {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
};

const daysFromToday = (days) => new Date(todayUtc().getTime() + days * DAY_MS);

const WEEKDAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];

const academicYear = () => {
  const now = new Date();
  const start = now.getMonth() >= 5 ? now.getFullYear() : now.getFullYear() - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, "0")}`;
};

const grade = (pct) => {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  return "F";
};

const reference = (n) => `SCMSDEMO${String(n).padStart(4, "0")}`;

/*
|--------------------------------------------------------------------------
| Source Data
|--------------------------------------------------------------------------
*/

const DEPARTMENTS = [
  {
    departmentCode: "CSE",
    departmentName: "Computer Science & Engineering",
    description: "Programming, systems, data and software engineering.",
    email: "cse@scms.edu",
    phone: "9876500001",
  },
  {
    departmentCode: "ECE",
    departmentName: "Electronics & Communication Engineering",
    description: "Circuits, signals, embedded systems and communication.",
    email: "ece@scms.edu",
    phone: "9876500002",
  },
  {
    departmentCode: "MBA",
    departmentName: "Business Administration",
    description: "Management, finance, marketing and organisational studies.",
    email: "mba@scms.edu",
    phone: "9876500003",
  },
];

const COURSES = [
  { dept: "CSE", courseCode: "BTCSE", courseName: "B.Tech Computer Science", duration: 4, semesterCount: 8, fee: { tuitionFee: 75000, examFee: 4000, libraryFee: 3000, otherFee: 3000 } },
  { dept: "ECE", courseCode: "BTECE", courseName: "B.Tech Electronics & Communication", duration: 4, semesterCount: 8, fee: { tuitionFee: 70000, examFee: 4000, libraryFee: 3000, otherFee: 3000 } },
  { dept: "MBA", courseCode: "MBA", courseName: "Master of Business Administration", duration: 2, semesterCount: 4, fee: { tuitionFee: 110000, examFee: 5000, libraryFee: 3000, otherFee: 2000 } },
];

// All seeded students are in semester 3
const SEMESTER = 3;

const SUBJECTS = [
  { course: "BTCSE", subjectCode: "CS301", subjectName: "Data Structures", credits: 4 },
  { course: "BTCSE", subjectCode: "CS302", subjectName: "Operating Systems", credits: 4 },
  { course: "BTCSE", subjectCode: "CS303", subjectName: "Database Management Systems", credits: 3 },
  { course: "BTCSE", subjectCode: "CS304", subjectName: "Discrete Mathematics", credits: 3 },
  { course: "BTECE", subjectCode: "EC301", subjectName: "Signals & Systems", credits: 4 },
  { course: "BTECE", subjectCode: "EC302", subjectName: "Analog Circuits", credits: 4 },
  { course: "BTECE", subjectCode: "EC303", subjectName: "Digital Electronics", credits: 3 },
  { course: "MBA", subjectCode: "MB301", subjectName: "Marketing Management", credits: 3 },
  { course: "MBA", subjectCode: "MB302", subjectName: "Financial Accounting", credits: 3 },
  { course: "MBA", subjectCode: "MB303", subjectName: "Organisational Behaviour", credits: 3 },
];

// `teaches` = subject codes this faculty member handles
const FACULTY = [
  { dept: "CSE", employeeId: "EMP1001", firstName: "Anita", lastName: "Sharma", gender: "FEMALE", qualification: "Ph.D. Computer Science", specialization: "Algorithms", experience: 12, teaches: ["CS301", "CS304"] },
  { dept: "CSE", employeeId: "EMP1002", firstName: "Rajesh", lastName: "Kumar", gender: "MALE", qualification: "M.Tech Computer Science", specialization: "Systems", experience: 8, teaches: ["CS302", "CS303"] },
  { dept: "ECE", employeeId: "EMP2001", firstName: "Priya", lastName: "Nair", gender: "FEMALE", qualification: "Ph.D. Electronics", specialization: "Signal Processing", experience: 10, teaches: ["EC301", "EC303"] },
  { dept: "ECE", employeeId: "EMP2002", firstName: "Vikram", lastName: "Singh", gender: "MALE", qualification: "M.Tech VLSI", specialization: "Analog Design", experience: 6, teaches: ["EC302"] },
  { dept: "MBA", employeeId: "EMP3001", firstName: "Meera", lastName: "Iyer", gender: "FEMALE", qualification: "Ph.D. Management", specialization: "Marketing", experience: 14, teaches: ["MB301", "MB303"] },
  { dept: "MBA", employeeId: "EMP3002", firstName: "Arjun", lastName: "Mehta", gender: "MALE", qualification: "MBA, CA", specialization: "Finance", experience: 9, teaches: ["MB302"] },
];

// `attendRate` / `ability` shape their attendance and marks;
// `fee` picks the payment scenario seeded for them
const STUDENTS = [
  { course: "BTCSE", studentId: "CSE23001", firstName: "Aarav", lastName: "Patel", gender: "MALE", attendRate: 0.94, ability: 0.86, fee: "paid" },
  { course: "BTCSE", studentId: "CSE23002", firstName: "Diya", lastName: "Reddy", gender: "FEMALE", attendRate: 0.88, ability: 0.78, fee: "upi-pending" },
  { course: "BTCSE", studentId: "CSE23003", firstName: "Kabir", lastName: "Joshi", gender: "MALE", attendRate: 0.66, ability: 0.58, fee: "partial" },
  { course: "BTCSE", studentId: "CSE23004", firstName: "Sneha", lastName: "Gupta", gender: "FEMALE", attendRate: 0.81, ability: 0.91, fee: "cash-pending" },
  { course: "BTCSE", studentId: "CSE23005", firstName: "Rohan", lastName: "Das", gender: "MALE", attendRate: 0.52, ability: 0.45, fee: "unpaid" },
  { course: "BTECE", studentId: "ECE23001", firstName: "Ishaan", lastName: "Verma", gender: "MALE", attendRate: 0.9, ability: 0.74, fee: "paid" },
  { course: "BTECE", studentId: "ECE23002", firstName: "Ananya", lastName: "Rao", gender: "FEMALE", attendRate: 0.77, ability: 0.82, fee: "partial" },
  { course: "BTECE", studentId: "ECE23003", firstName: "Zara", lastName: "Khan", gender: "FEMALE", attendRate: 0.71, ability: 0.63, fee: "upi-started" },
  { course: "BTECE", studentId: "ECE23004", firstName: "Nikhil", lastName: "Menon", gender: "MALE", attendRate: 0.85, ability: 0.69, fee: "unpaid" },
  { course: "MBA", studentId: "MBA24001", firstName: "Kavya", lastName: "Pillai", gender: "FEMALE", attendRate: 0.92, ability: 0.88, fee: "paid" },
  { course: "MBA", studentId: "MBA24002", firstName: "Aditya", lastName: "Bose", gender: "MALE", attendRate: 0.74, ability: 0.71, fee: "partial" },
  { course: "MBA", studentId: "MBA24003", firstName: "Riya", lastName: "Kapoor", gender: "FEMALE", attendRate: 0.83, ability: 0.76, fee: "cash-pending" },
];

// Weekly slots per subject: [day, start, end]
const SLOTS = [
  ["MONDAY", "09:00", "10:00"],
  ["TUESDAY", "10:00", "11:00"],
  ["WEDNESDAY", "11:15", "12:15"],
  ["THURSDAY", "09:00", "10:00"],
  ["FRIDAY", "10:00", "11:00"],
  ["MONDAY", "11:15", "12:15"],
  ["TUESDAY", "13:00", "14:00"],
  ["THURSDAY", "11:15", "12:15"],
];

const emailFor = (person, domain) =>
  `${person.firstName}.${person.lastName}@${domain}`.toLowerCase();

/*
|--------------------------------------------------------------------------
| Seed
|--------------------------------------------------------------------------
*/

const run = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not set in backend/.env");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log(`Connected to database "${mongoose.connection.name}"`);

  if (RESET) {
    console.log("--reset: deleting existing app data…");
    await Promise.all(ALL_MODELS.map((model) => model.deleteMany({})));
  } else {
    const [users, departments] = await Promise.all([
      User.countDocuments(),
      Department.countDocuments(),
    ]);

    if (users || departments) {
      console.log(
        `\nThe database already has data (${users} users, ${departments} departments).` +
          "\nNothing was changed. To wipe it and load sample data instead, run:" +
          "\n\n  npm run seed -- --reset\n"
      );
      return;
    }
  }

  const year = academicYear();

  /* Users: admin ------------------------------------------------------- */

  await User.create({
    firstName: "Admin",
    lastName: "Office",
    email: "admin@scms.edu",
    password: PASSWORD,
    role: "admin",
  });

  /* Departments & courses ---------------------------------------------- */

  const deptByCode = {};
  for (const dept of DEPARTMENTS) {
    deptByCode[dept.departmentCode] = await Department.create(dept);
  }

  const courseByCode = {};
  for (const { dept, fee, ...course } of COURSES) {
    courseByCode[course.courseCode] = await Course.create({
      ...course,
      department: deptByCode[dept]._id,
      description: `${course.courseName} programme.`,
    });
  }

  /* Subjects ----------------------------------------------------------- */

  const subjectByCode = {};
  for (const { course, ...subject } of SUBJECTS) {
    const courseDoc = courseByCode[course];
    subjectByCode[subject.subjectCode] = await Subject.create({
      ...subject,
      course: courseDoc._id,
      department: courseDoc.department,
      semester: SEMESTER,
    });
  }

  /* Faculty (+ login accounts) ----------------------------------------- */

  const facultyBySubject = {};
  const facultyDocs = [];

  for (const [i, { dept, teaches, ...person }] of FACULTY.entries()) {
    const email = emailFor(person, "scms.edu");

    const user = await User.create({
      firstName: person.firstName,
      lastName: person.lastName,
      email,
      password: PASSWORD,
      role: "faculty",
    });

    const faculty = await Faculty.create({
      ...person,
      email,
      user: user._id,
      department: deptByCode[dept]._id,
      phone: `98765100${String(i + 1).padStart(2, "0")}`,
      joiningDate: new Date(Date.UTC(2026 - person.experience, 6, 1)),
      salary: 60000 + person.experience * 4000,
      address: "Faculty Quarters, SCMS Campus",
    });

    facultyDocs.push(faculty);
    teaches.forEach((code) => {
      facultyBySubject[code] = faculty;
    });
  }

  // First faculty member of each department is its HOD
  for (const dept of Object.values(deptByCode)) {
    const hod = facultyDocs.find((f) => String(f.department) === String(dept._id));
    await Department.updateOne({ _id: dept._id }, { hod: hod._id });
  }

  /* Students (+ login accounts) ---------------------------------------- */

  const studentsByCourse = {};
  const studentDocs = [];

  for (const [i, { course, attendRate, ability, fee, ...person }] of STUDENTS.entries()) {
    const email = emailFor(person, "student.scms.edu");
    const courseDoc = courseByCode[course];

    const user = await User.create({
      firstName: person.firstName,
      lastName: person.lastName,
      email,
      password: PASSWORD,
      role: "student",
    });

    const student = await Student.create({
      ...person,
      email,
      user: user._id,
      course: courseDoc._id,
      department: courseDoc.department,
      phone: `98765200${String(i + 1).padStart(2, "0")}`,
      dateOfBirth: new Date(Date.UTC(2004 + (i % 3), i % 12, 5 + i)),
      admissionDate: new Date(Date.UTC(course === "MBA" ? 2025 : 2024, 6, 15)),
      semester: SEMESTER,
      guardianName: `Mr. ${person.lastName}`,
      guardianPhone: `98765300${String(i + 1).padStart(2, "0")}`,
      address: `${12 + i}, MG Road, Bengaluru`,
    });

    const meta = { student, attendRate, ability, fee };
    studentDocs.push(meta);
    (studentsByCourse[course] ||= []).push(meta);
  }

  /* Timetable ---------------------------------------------------------- */

  // subject code → weekdays it is taught on
  const subjectDays = {};

  for (const course of Object.keys(courseByCode)) {
    const courseSubjects = SUBJECTS.filter((s) => s.course === course);

    for (const [i, { subjectCode }] of courseSubjects.entries()) {
      const slots = [SLOTS[i * 2], SLOTS[i * 2 + 1]];
      const subject = subjectByCode[subjectCode];

      for (const [day, startTime, endTime] of slots) {
        await Timetable.create({
          department: subject.department,
          course: subject.course,
          semester: SEMESTER,
          subject: subject._id,
          faculty: facultyBySubject[subjectCode]._id,
          day,
          startTime,
          endTime,
          roomNumber: `${course === "MBA" ? "M" : course === "BTECE" ? "E" : "C"}-${101 + i}`,
        });
        (subjectDays[subjectCode] ||= []).push(day);
      }
    }
  }

  /* Attendance: every timetabled class over the last 8 weeks ----------- */

  let sessionCount = 0;
  let recordCount = 0;

  for (let offset = -56; offset <= -1; offset += 1) {
    const date = daysFromToday(offset);
    const weekday = WEEKDAYS[date.getUTCDay()];

    for (const { course, subjectCode } of SUBJECTS) {
      if (!subjectDays[subjectCode]?.includes(weekday)) continue;

      const subject = subjectByCode[subjectCode];

      const session = await Attendance.create({
        department: subject.department,
        course: subject.course,
        subject: subject._id,
        faculty: facultyBySubject[subjectCode]._id,
        semester: SEMESTER,
        attendanceDate: date,
      });

      const records = studentsByCourse[course].map(({ student, attendRate }) => {
        const roll = random();
        let status = "ABSENT";
        if (roll < attendRate - 0.06) status = "PRESENT";
        else if (roll < attendRate) status = "LATE";

        return { attendance: session._id, student: student._id, status };
      });

      await AttendanceRecord.insertMany(records);
      sessionCount += 1;
      recordCount += records.length;
    }
  }

  /* Exams & results ---------------------------------------------------- */

  let resultCount = 0;

  for (const { course, subjectCode, subjectName } of SUBJECTS) {
    const subject = subjectByCode[subjectCode];
    const base = {
      department: subject.department,
      course: subject.course,
      subject: subject._id,
      faculty: facultyBySubject[subjectCode]._id,
      semester: SEMESTER,
    };

    // Completed internal exam, with results
    const internal = await Exam.create({
      ...base,
      examName: `${subjectName} — Internal 1`,
      examType: "INTERNAL",
      examDate: daysFromToday(-24 - (resultCount % 4)),
      maxMarks: 50,
      description: "First internal assessment.",
    });

    for (const { student, ability } of studentsByCourse[course]) {
      const pct = Math.min(0.98, Math.max(0.25, ability + (random() - 0.5) * 0.2));
      const marks = Math.round(pct * internal.maxMarks);

      await ExamResult.create({
        exam: internal._id,
        student: student._id,
        marksObtained: marks,
        grade: grade((marks / internal.maxMarks) * 100),
        remarks: pct < 0.4 ? "Needs improvement" : "",
      });
      resultCount += 1;
    }

    // Upcoming end-semester exam (no results yet)
    await Exam.create({
      ...base,
      examName: `${subjectName} — End Semester`,
      examType: "EXTERNAL",
      examDate: daysFromToday(30 + (resultCount % 6)),
      maxMarks: 100,
      description: "End-semester examination.",
    });
  }

  /* Fees: one structure per course, one fee per student ----------------- */

  const structureByCourse = {};
  for (const { courseCode, fee } of COURSES) {
    const totalAmount = fee.tuitionFee + fee.examFee + fee.libraryFee + fee.otherFee;
    structureByCourse[courseCode] = await FeeStructure.create({
      course: courseByCode[courseCode]._id,
      semester: SEMESTER,
      academicYear: year,
      ...fee,
      totalAmount,
    });
  }

  let refNo = 1;
  const paid = (amount, mode, daysAgo, extra = {}) => ({
    amount,
    paymentMode: mode,
    paymentDate: daysFromToday(-daysAgo),
    status: PAYMENT_STATUS.SUCCESS,
    transactionId: mode === "CASH" ? "" : `UTR${400000000000 + refNo * 7919}`,
    reference: reference(refNo++),
    ...extra,
  });

  for (const { student, fee } of studentDocs) {
    const courseCode = STUDENTS.find((s) => s.studentId === student.studentId).course;
    const structure = structureByCourse[courseCode];
    const total = structure.totalAmount;
    const half = Math.round(total / 2);

    const scenarios = {
      paid: [paid(half, "UPI", 60), paid(total - half, "CASH", 20)],
      partial: [paid(half, "BANK_TRANSFER", 45)],
      unpaid: [],
      "upi-pending": [
        paid(half, "UPI", 50),
        {
          amount: total - half,
          paymentMode: "UPI",
          paymentDate: daysFromToday(-1),
          status: PAYMENT_STATUS.PENDING_VERIFICATION,
          transactionId: `${612345670000 + refNo}`,
          reference: reference(refNo++),
          requestedBy: student.user,
        },
      ],
      "cash-pending": [
        paid(30000, "CASH", 40),
        {
          amount: 20000,
          paymentMode: "CASH",
          paymentDate: daysFromToday(-2),
          status: PAYMENT_STATUS.PENDING_VERIFICATION,
          reference: reference(refNo++),
          requestedBy: student.user,
        },
      ],
      "upi-started": [
        {
          amount: 25000,
          paymentMode: "UPI",
          paymentDate: daysFromToday(0),
          status: PAYMENT_STATUS.INITIATED,
          reference: reference(refNo++),
          requestedBy: student.user,
        },
      ],
    };

    const payments = scenarios[fee];

    await StudentFee.create({
      student: student._id,
      feeStructure: structure._id,
      totalAmount: total,
      payments,
      ...computeFeeTotals(total, payments),
    });
  }

  /* Announcements ------------------------------------------------------ */

  const admin = await User.findOne({ role: "admin" });
  const announce = (faculty, title, content, daysAgo) => ({
    title,
    content,
    announcementDate: daysFromToday(-daysAgo),
    createdBy: faculty ? faculty.user : admin._id,
    faculty: faculty ? faculty._id : null,
  });

  await Announcement.insertMany([
    announce(null, "End-semester exam timetable published", "The end-semester examination timetable is now available under Exams. Exams begin next month — please check your dates and rooms.\n\nHall tickets will be issued one week before the first exam.", 1),
    announce(facultyDocs[0], "Data Structures assignment 3", "Assignment 3 (Trees and Graphs) is due next Friday. Submit your solutions in class. Late submissions lose 10% per day.", 3),
    announce(facultyDocs[2], "Signals & Systems lab moved", "This week's Signals & Systems lab moves from Wednesday to Thursday, 2:00–4:00 PM, Lab E-201.", 5),
    announce(facultyDocs[4], "Guest lecture: Digital Marketing Trends", "A guest lecture on digital marketing trends will be held in the seminar hall on Saturday at 11 AM. Attendance is mandatory for MBA students.", 8),
    announce(null, "Fee payment reminder", `Semester ${SEMESTER} fees for ${year} are due by the end of this month. You can pay by UPI or in cash at the accounts office from the Fees & Payments page.`, 10),
    announce(facultyDocs[1], "Operating Systems mid-term syllabus", "The mid-term covers Units 1–3: processes, threads, CPU scheduling and synchronisation.", 14),
  ]);

  /* Summary ------------------------------------------------------------ */

  console.log(`
Sample data loaded:
  ${DEPARTMENTS.length} departments, ${COURSES.length} courses, ${SUBJECTS.length} subjects
  ${FACULTY.length} faculty, ${STUDENTS.length} students, 1 admin
  ${sessionCount} attendance sessions (${recordCount} records), ${resultCount} exam results
  ${STUDENTS.length} fee records, 6 announcements

Logins (password for every account: ${PASSWORD})
  Admin    admin@scms.edu
  Faculty  ${emailFor(FACULTY[0], "scms.edu")}   (and ${FACULTY.length - 1} more, firstname.lastname@scms.edu)
  Student  ${emailFor(STUDENTS[0], "student.scms.edu")}   (and ${STUDENTS.length - 1} more, firstname.lastname@student.scms.edu)
`);
};

run()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
