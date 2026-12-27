import Department from "../../models/Department.js";
import Course from "../../models/Course.js";
import Subject from "../../models/Subject.js";
import Faculty from "../../models/Faculty.js";
import Student from "../../models/Student.js";
import Attendance from "../../models/Attendance.js";

import ApiError from "../../utils/ApiError.js";
import validateObjectId from "../../utils/validateObjectId.js";

const validateAttendance = async (attendanceData) => {
const {
  department,
  course,
  subject,
  faculty,
  semester,
  attendanceDate,
  records,
  ignoreAttendanceId,
} = attendanceData;

  /*
  |--------------------------------------------------------------------------
  | Validate ObjectIds
  |--------------------------------------------------------------------------
  */

  validateObjectId(department, "Department");
  validateObjectId(course, "Course");
  validateObjectId(subject, "Subject");
  validateObjectId(faculty, "Faculty");

  /*
  |--------------------------------------------------------------------------
  | Department
  |--------------------------------------------------------------------------
  */

  const departmentDoc = await Department.findById(department);

  if (!departmentDoc) {
    throw new ApiError(404, "Department not found.");
  }

  /*
  |--------------------------------------------------------------------------
  | Course
  |--------------------------------------------------------------------------
  */

  const courseDoc = await Course.findById(course);

  if (!courseDoc) {
    throw new ApiError(404, "Course not found.");
  }

  if (courseDoc.department.toString() !== department) {
    throw new ApiError(
      400,
      "Selected course does not belong to the selected department."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Subject
  |--------------------------------------------------------------------------
  */
  const subjectDoc = await Subject.findById(subject);

  if (!subjectDoc) {
    throw new ApiError(404, "Subject not found.");
  }

  if (subjectDoc.course.toString() !== course) {
    throw new ApiError(
      400,
      "Selected subject does not belong to the selected course."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Faculty
  |--------------------------------------------------------------------------
  */
console.log(faculty)
  const facultyDoc = await Faculty.findById(faculty);

  if (!facultyDoc) {
    throw new ApiError(404, "Faculty not found.");
  }

  if (facultyDoc.department.toString() !== department) {
    throw new ApiError(
      400,
      "Selected faculty does not belong to the selected department."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Semester Validation
  |--------------------------------------------------------------------------
  */

  if (semester > courseDoc.semesterCount) {
    throw new ApiError(
      400,
      `Semester cannot exceed ${courseDoc.semesterCount}.`
    );
  }

/*
|--------------------------------------------------------------------------
| Duplicate Attendance Session
|--------------------------------------------------------------------------
*/

const duplicateQuery = {
  subject,
  faculty,
  attendanceDate: new Date(attendanceDate),
};

if (attendanceData.ignoreAttendanceId) {
  duplicateQuery._id = {
    $ne: attendanceData.ignoreAttendanceId,
  };
}

const existingAttendance = await Attendance.findOne(
  duplicateQuery
);

if (existingAttendance) {
  throw new ApiError(
    409,
    "Attendance has already been marked for this subject on the selected date."
  );
}

  /*
  |--------------------------------------------------------------------------
  | Duplicate Students in Payload
  |--------------------------------------------------------------------------
  */

  const studentIds = records.map((record) => record.student);

  const uniqueStudentIds = new Set(studentIds);

  if (studentIds.length !== uniqueStudentIds.size) {
    throw new ApiError(
      400,
      "Duplicate students found in attendance records."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Validate Students
  |--------------------------------------------------------------------------
  */

  const students = await Student.find({
    _id: { $in: studentIds },
  });

  if (students.length !== studentIds.length) {
    throw new ApiError(
      404,
      "One or more students were not found."
    );
  }

  for (const student of students) {
    if (student.department.toString() !== department) {
      throw new ApiError(
        400,
        `Student ${student.studentId} does not belong to the selected department.`
      );
    }

    if (student.course.toString() !== course) {
      throw new ApiError(
        400,
        `Student ${student.studentId} does not belong to the selected course.`
      );
    }

    if (student.semester !== semester) {
      throw new ApiError(
        400,
        `Student ${student.studentId} belongs to Semester ${student.semester}.`
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Return Validated Documents
  |--------------------------------------------------------------------------
  */

  return {
    department: departmentDoc,
    course: courseDoc,
    subject: subjectDoc,
    faculty: facultyDoc,
    students,
  };
};

export default validateAttendance;