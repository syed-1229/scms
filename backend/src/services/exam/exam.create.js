import Exam from "../../models/Exam.js";
import STATUS from "../../constants/status.js";
import validateExam from "./exam.validation.js";


/*
|--------------------------------------------------------------------------
| Create Exam
|--------------------------------------------------------------------------
*/

const createExam = async (examData) => {


  /*
  |--------------------------------------------------------------------------
  | Validate References & Business Rules
  |--------------------------------------------------------------------------
  */

  await validateExam(examData);



  /*
  |--------------------------------------------------------------------------
  | Create Exam
  |--------------------------------------------------------------------------
  */

  const exam = await Exam.create({
    department: examData.department,
    course: examData.course,
    subject: examData.subject,
    faculty: examData.faculty,

    examName: examData.examName,
    examType: examData.examType,

    semester: examData.semester,

    examDate: examData.examDate,

    maxMarks: examData.maxMarks,

    description:
      examData.description || "",

    status:
      examData.status || STATUS.ACTIVE,
  });



  return exam;

};


export default createExam;