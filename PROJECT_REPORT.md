<div align="center">

# SMART COLLEGE MANAGEMENT SYSTEM (SCMS)

### A Web-Based Platform for Academic, Attendance, Examination and Fee Management with Role-Based Access

<br>

A Project Report submitted in partial fulfilment of the requirements for the award of the degree of

**[Name of the Programme, e.g. Bachelor of Computer Applications]**

<br>

Submitted by

| Name | Register Number |
|---|---|
| [Student Name 1] | [Register No.] |
| [Student Name 2] | [Register No.] |
| [Student Name 3] | [Register No.] |

<br>

Under the guidance of

**[Guide Name]**
[Designation], [Department]

<br>

**DEPARTMENT OF [DEPARTMENT NAME]**
**[NAME OF THE INSTITUTION]**
[City – PIN]
(Affiliated to [University Name])

**Academic Year 2026 – 2027**

</div>

<div style="page-break-after: always;"></div>

<div align="center">

## CERTIFICATE

</div>

This is to certify that the project work entitled **"Smart College Management System (SCMS)"** is a bonafide work carried out by **[Student Name 1] ([Register No.])**, **[Student Name 2] ([Register No.])** and **[Student Name 3] ([Register No.])**, students of **[Programme]**, **[Department]**, **[Institution]**, in partial fulfilment of the requirements for the award of the degree of **[Programme]** of **[University]** during the academic year **2026 – 2027**. It is certified that all corrections and suggestions indicated during internal assessment have been incorporated in the report. The project report has been approved as it satisfies the academic requirements prescribed for the said degree.

<br><br><br>

| | | |
|---|---|---|
| **Signature of the Guide** | **Signature of the Head of the Department** | **Signature of the Principal** |
| [Guide Name] | [HOD Name] | [Principal Name] |
| [Designation] | Head, Dept. of [Department] | [Institution] |

<br><br>

**External Viva-Voce**

| Name of the Examiner | Signature with Date |
|---|---|
| 1. | |
| 2. | |

<div style="page-break-after: always;"></div>

<div align="center">

## DECLARATION

</div>

We, **[Student Name 1]**, **[Student Name 2]** and **[Student Name 3]**, students of **[Programme]**, **[Department]**, **[Institution]**, hereby declare that the project work entitled **"Smart College Management System (SCMS)"** has been carried out by us under the guidance of **[Guide Name]**, **[Designation]**, **[Department]**, and submitted in partial fulfilment of the requirements for the award of the degree of **[Programme]** of **[University]** during the academic year **2026 – 2027**.

We further declare that this work is original, that it has not been submitted to any other university or institution for the award of any degree or diploma, and that all third-party software, libraries and references used in this work have been duly acknowledged.

<br><br>

**Place:** [City]
**Date:** [DD/MM/YYYY]

| Name | Register Number | Signature |
|---|---|---|
| [Student Name 1] | [Register No.] | |
| [Student Name 2] | [Register No.] | |
| [Student Name 3] | [Register No.] | |

<div style="page-break-after: always;"></div>

<div align="center">

## ACKNOWLEDGEMENT

</div>

The satisfaction that accompanies the successful completion of any task would be incomplete without mentioning the people who made it possible and whose constant guidance and encouragement crowned our efforts with success.

We express our sincere gratitude to **[Principal Name]**, Principal, **[Institution]**, for providing us with the facilities and an environment that made this project possible.

We are grateful to **[HOD Name]**, Head of the Department of **[Department]**, for the encouragement and support extended to us throughout the course of this work.

We express our heartfelt thanks to our guide, **[Guide Name]**, **[Designation]**, for the valuable guidance, timely suggestions and constant motivation that helped us complete this project successfully.

We also thank all the teaching and non-teaching staff of the Department of **[Department]** for their co-operation, and our families and friends for their support and encouragement.

We gratefully acknowledge the open-source projects on which this system is built, including React, React Router, Vite, Axios, Node.js, Express, MongoDB, Mongoose, jsonwebtoken, bcryptjs, express-validator and PDFKit. These tools are used under their respective open-source licences (MIT, BSD and SSPL/Community licences), and the details are listed in Chapter 6 and in the References.

<br>

[Student Name 1]
[Student Name 2]
[Student Name 3]

<div style="page-break-after: always;"></div>

<div align="center">

## ABSTRACT

</div>

Academic administration in many colleges is still carried out with paper registers, spreadsheets and notice boards. Attendance is marked in registers and totalled manually at the end of the term, marks are maintained in separate files, fee receipts are tracked by hand and announcements reach students only when they visit the notice board. Students have no single place to see their own attendance, results or dues, and the staff spend considerable time on repetitive record keeping and on answering the same queries.

The **Smart College Management System (SCMS)** is a web-based application developed to solve this problem. It provides one integrated platform for three types of users — the **administration office**, **faculty** and **students** — each with a dashboard and functions appropriate to their role, together with a public website that visitors can browse without logging in.

The system is organised into the following major modules: public website (Home and About pages); authentication and role-based access; academic structure (departments, courses and subjects); faculty and student management; timetable management with clash detection; subject-wise attendance; attendance analytics with charts; examinations and exam results, where faculty manage marks only for their own subjects; fee structures and student fees; student fee payment by cash or UPI with verification by the accounts office; student academic report with PDF download; announcements; and a rule-based help chatbot.

The application follows a three-tier architecture. The front end is a single-page application built with **React 19** and **Vite**, the back end is a REST API built with **Node.js** and **Express 5**, and the data is stored in **MongoDB** through **Mongoose**. Authentication uses **JSON Web Tokens** with passwords hashed using **bcrypt**, and every API is protected by role-based authorisation on the server. Student reports are generated as PDF files on the server using **PDFKit**.

The developed system replaces manual registers with a centralised database, gives every student a live view of their attendance percentage, results and fee status, allows faculty to record attendance and marks in a few clicks, and gives the administration office a single point of control for academic and financial records. The system was tested with seeded sample data using API-level and browser-level test cases covering all major modules and role-based access rules, and all executed test cases passed.

**Keywords:** College Management System, Role-Based Access Control, Attendance Analytics, MERN Stack, REST API, JWT Authentication, UPI Payment, PDF Report.

<div style="page-break-after: always;"></div>

<div align="center">

## TABLE OF CONTENTS

</div>

| Sl. No. | Content | Page No. |
|:---:|---|:---:|
| | Certificate | – |
| | Declaration | – |
| | Acknowledgement | – |
| | Abstract | i |
| | List of Figures | iii |
| | List of Tables | iv |
| **1** | **Introduction** | **1 – 2** |
| | 1.1 Background | 1 |
| | 1.2 Motivation | 1 |
| | 1.3 Objectives | 2 |
| | 1.4 Scope of the Project | 2 |
| | 1.5 Project Overview | 2 |
| | 1.6 Organisation of the Report | 2 |
| **2** | **Problem Definition** | **3 – 5** |
| | 2.1 Existing System | 3 |
| | 2.2 Limitations of the Existing System | 3 |
| | 2.3 Problem Statement | 4 |
| | 2.4 Proposed System | 4 |
| | 2.5 How the Proposed System Addresses the Limitations | 5 |
| | 2.6 Need for the Proposed System | 5 |
| **3** | **Feasibility Study** | **6 – 8** |
| | 3.1 Technical Feasibility | 6 |
| | 3.2 Operational Feasibility | 7 |
| | 3.3 Economic Feasibility | 7 |
| | 3.4 Schedule Feasibility | 8 |
| | 3.5 Feasibility Summary | 8 |
| **4** | **System Analysis & Modules** | **9 – 19** |
| | 4.1 Requirement Analysis | 9 |
| | 4.2 Hardware Requirements | 9 |
| | 4.3 Software Requirements | 10 |
| | 4.4 Functional Requirements | 10 |
| | 4.5 Non-Functional Requirements | 12 |
| | 4.6 User Roles and Access Matrix | 13 |
| | 4.7 Module Description | 14 |
| **5** | **System Design** | **20 – 26** |
| | 5.1 System Architecture | 20 |
| | 5.2 Data Flow Diagrams | 21 |
| | 5.3 Entity–Relationship Diagram | 23 |
| | 5.4 Database Design | 24 |
| | 5.5 User Interface Design | 26 |
| **6** | **Tools & Technologies** | **27 – 29** |
| | 6.1 Front-End Technologies | 27 |
| | 6.2 Back-End Technologies | 28 |
| | 6.3 Database | 28 |
| | 6.4 Development and Testing Tools | 29 |
| | 6.5 Summary of Tools, Versions and Licences | 29 |
| **7** | **Implementation** | **30 – 63** |
| | 7.1 Project Structure | 30 |
| | 7.2 Environment Configuration | 31 |
| | 7.3 Back-End Implementation | 32 |
| | 7.4 Front-End Implementation | 36 |
| | 7.5 Module-wise Implementation | 39 |
| | 7.6 Security Implementation | 62 |
| | 7.7 Sample Data Loader | 63 |
| **8** | **Testing & Results** | **64 – 67** |
| | 8.1 Test Strategy | 64 |
| | 8.2 Test Environment | 64 |
| | 8.3 Test Cases | 65 |
| | 8.4 Test Summary | 66 |
| | 8.5 Results | 67 |
| **9** | **Future Enhancement** | **68 – 70** |
| **10** | **Conclusion** | **71** |
| | **Bibliography / References** | **72** |

<div style="page-break-after: always;"></div>

<div align="center">

## LIST OF FIGURES

</div>

| Figure No. | Title | Page No. |
|:---:|---|:---:|
| 5.1 | Three-Tier Architecture of SCMS | |
| 5.2 | Request-Processing Pipeline in the Back End | |
| 5.3 | Level 0 Data Flow Diagram (Context Diagram) | |
| 5.4 | Level 1 Data Flow Diagram | |
| 5.5 | Level 2 DFD — Record Attendance (Process 5.0) | |
| 5.6 | Level 2 DFD — Manage Exam Results (Process 6.0) | |
| 5.7 | Level 2 DFD — Manage Fees & Payments (Process 7.0) | |
| 5.8 | Entity–Relationship Diagram of SCMS | |
| 5.9 | Layout of the Public Pages | |
| 5.10 | Layout of the Logged-in (Dashboard) Area | |
| 7.1 | Source Code Organisation of SCMS | |
| 7.2 | Public Home Page | |
| 7.3 | About Page | |
| 7.4 | Login Page | |
| 7.5 | Registration Page | |
| 7.6 | Admin Dashboard | |
| 7.7 | Faculty Dashboard | |
| 7.8 | Student Dashboard | |
| 7.9 | Department Management Screen | |
| 7.10 | Course Management Screen | |
| 7.11 | Subject Management Screen | |
| 7.12 | Faculty Management Screen | |
| 7.13 | Student Management Screen | |
| 7.14 | Timetable Management Screen (Admin) | |
| 7.15 | My Timetable Screen | |
| 7.16 | Take Attendance Form | |
| 7.17 | Attendance Sessions List (Faculty) | |
| 7.18 | My Attendance — Analytics Charts | |
| 7.19 | My Attendance — Table View and Class Records | |
| 7.20 | Exams Screen (Faculty, Read-only) | |
| 7.21 | Exam Results Screen | |
| 7.22 | Add Exam Result Form | |
| 7.23 | My Results Screen (Student) | |
| 7.24 | Fee Structure Screen | |
| 7.25 | Student Fees Screen (Admin) | |
| 7.26 | Fees & Payments Screen (Student) | |
| 7.27 | Make a Payment Dialog | |
| 7.28 | UPI Payment Details and UTR Entry | |
| 7.29 | Cash Payment Request Confirmation | |
| 7.30 | Verify Payments Dialog (Admin) | |
| 7.31 | My Report Screen | |
| 7.32 | Generated PDF Report | |
| 7.33 | Announcements Screen (Faculty) | |
| 7.34 | New Announcement Form | |
| 7.35 | Help Chatbot for a Visitor | |
| 7.36 | Help Chatbot for a Student | |
| 7.37 | Profile and Change Password Screen | |

<div style="page-break-after: always;"></div>

<div align="center">

## LIST OF TABLES

</div>

| Table No. | Title | Page No. |
|:---:|---|:---:|
| 1.1 | Overview of Users and Their Main Functions | |
| 2.1 | Limitations of the Existing System | |
| 2.2 | Mapping of Limitations to Features of the Proposed System | |
| 3.1 | Cost Estimate of the Proposed System | |
| 3.2 | Project Schedule | |
| 3.3 | Feasibility Summary | |
| 4.1 | Hardware Requirements | |
| 4.2 | Software Requirements | |
| 4.3 | Functional Requirements | |
| 4.4 | Non-Functional Requirements | |
| 4.5 | Role-Based Access Matrix | |
| 4.6 | Description of the Public Website Module | |
| 4.7 | Description of the Authentication and Profile Module | |
| 4.8 | Description of the Academic Structure Module (Departments, Courses, Subjects) | |
| 4.9 | Description of the Faculty Management Module | |
| 4.10 | Description of the Student Management Module | |
| 4.11 | Description of the Timetable Module | |
| 4.12 | Description of the Attendance Module | |
| 4.13 | Description of the Attendance Analytics Module | |
| 4.14 | Description of the Examination Module | |
| 4.15 | Description of the Exam Result Module | |
| 4.16 | Description of the Fee Management Module | |
| 4.17 | Description of the Fee Payment Module (Student) | |
| 4.18 | Description of the Student Report Module | |
| 4.19 | Description of the Announcements Module | |
| 4.20 | Description of the Help Chatbot Module | |
| 4.21 | Description of the Dashboard Module | |
| 5.1 | Processes of the Level 1 DFD | |
| 5.2 | Relationships and Cardinalities | |
| 5.3 | users | |
| 5.4 | departments | |
| 5.5 | courses | |
| 5.6 | subjects | |
| 5.7 | faculties | |
| 5.8 | students | |
| 5.9 | timetables | |
| 5.10 | attendances (attendance sessions) | |
| 5.11 | attendancerecords | |
| 5.12 | exams | |
| 5.13 | examresults | |
| 5.14 | feestructures | |
| 5.15 | studentfees | |
| 5.16 | payments (embedded in studentfees) | |
| 5.17 | announcements | |
| 5.18 | Sidebar Navigation by Role | |
| 5.19 | Screens of the Application | |
| 6.1 | Third-Party Software Used, with Versions and Licences | |
| 7.1 | Environment Variables | |
| 7.2 | Summary of REST API Endpoints | |
| 7.3 | Chatbot Intents and Sample Questions | |
| 7.4 | Security Measures Implemented | |
| 8.1 | Test Environment | |
| 8.2 | Test Cases | |
| 8.3 | Summary of Automated Test Runs | |
| 8.4 | Defects Found and Fixed During Testing | |
| 8.5 | Objectives and Results | |

<div style="page-break-after: always;"></div>

# CHAPTER 1 — INTRODUCTION

## 1.1 Background

A college is run by a large number of routine academic and administrative activities: departments offer courses, courses are divided into semesters and subjects, faculty are assigned to subjects and classes are scheduled in a weekly timetable. Every class produces attendance data, every examination produces marks, and every student is linked to fee payments for each semester. In addition, the institution must communicate notices to students and answer frequent queries such as "What is my attendance?", "How much fee is pending?" or "When is the exam?".

In a large number of institutions these activities are still handled with attendance registers, spreadsheets maintained by individual staff members, printed fee receipts and physical notice boards. Information is scattered across several people and files, and the student — who is most affected by this information — has very little direct access to it.

A **College Management System** is a software application that centralises these records in one database and provides each user with access to the information and operations relevant to them. The **Smart College Management System (SCMS)** described in this report is such a system, developed as a web application that can be used from any modern browser on a computer or mobile phone.

## 1.2 Motivation

The project was motivated by the following observations:

- Attendance shortage is often discovered by students only at the end of the semester, when it is too late to correct. A live attendance percentage, broken down subject-wise and month-wise, allows students to act early.
- Faculty members spend significant time totalling registers and transferring marks into spreadsheets, which is repetitive and error-prone.
- Fee payment status is frequently unclear to students, and the accounts office must manually reconcile cash and UPI payments.
- Notices pinned on boards are missed by students who are not on campus.
- Routine questions to the office ("where can I see my fees?", "how do I download my result?") could be answered automatically.

## 1.3 Objectives

The objectives of the project, each of which corresponds to a function implemented in the system, are:

1. To provide a **public website** (Home and About pages) that visitors can view without logging in, with a login entry point.
2. To implement **secure, role-based authentication** for three roles — admin, faculty and student — with authorisation enforced on every server API, so that students can access only their own records.
3. To allow the admin office to maintain the **academic structure** (departments, courses, subjects), **faculty** and **student** records, **timetables** with clash detection, **examinations**, **fee structures** and **student fee assignments**.
4. To allow faculty to **record subject-wise attendance** for their classes and to view and modify only their own attendance sessions.
5. To allow faculty to view **examinations for their own subjects** and to **add, edit and delete exam results** only for those examinations and only for students enrolled in the exam's course.
6. To provide students with **attendance analytics** — overall percentage, present/late/absent split, subject-wise and monthly attendance — computed from the actual attendance records.
7. To allow students to view their **results** and to **download an academic report as a PDF** generated from their stored data.
8. To allow students to **view fees and make payments** by **cash** or **UPI**, with payments counted as paid only after verification by the accounts office.
9. To allow faculty and admin to **publish announcements** that all users can read.
10. To provide a **rule-based help chatbot** (without any AI service) that answers common questions and shows live figures to logged-in students.

## 1.4 Scope of the Project

**In scope.** The system covers a single institution with multiple departments and courses. It supports the three roles listed above, the management of academic master data, timetables, attendance, examinations and results, fees and payments, announcements, student reports and the help chatbot. It runs as a web application accessible from desktop and mobile browsers.

**Outside the scope of the current implementation:**

- Integration with a real online **payment gateway**. UPI payments are made by the student through their own UPI app using a payment link generated by the system, and are confirmed manually by the accounts office using the UPI transaction reference (UTR).
- **Password reset by e-mail**. The "Forgot password" screen exists, but sending reset e-mails is not implemented.
- E-mail or SMS **notifications**.
- **Library, hostel, transport and payroll** management.
- **Semester promotion**, automatic grade calculation and transcript generation across semesters.
- A native **mobile application** (the web interface is responsive instead).

## 1.5 Project Overview

SCMS consists of a React single-page application (front end), an Express REST API (back end) and a MongoDB database. Visitors land on the public Home page, can read the About page and log in. After login, each user is taken to a dashboard for their role, and a sidebar shows only the modules permitted for that role.

**Table 1.1: Overview of Users and Their Main Functions**

| User | Main Functions |
|---|---|
| Visitor (not logged in) | View Home and About pages, use the help chatbot, register, log in |
| Admin | Manage departments, courses, subjects, faculty, students, timetables, exams, exam results, fee structures and student fees; verify student payments; post and moderate announcements |
| Faculty | Take and edit own attendance sessions, view exams for own subjects, add/edit/delete results for own subjects, view own timetable, post and manage own announcements |
| Student | View dashboard, announcements, timetable, attendance with analytics, results, report (with PDF download), fees and payment history; pay by cash or UPI; use the chatbot |

## 1.6 Organisation of the Report

- **Chapter 2** describes the existing system, its limitations and the proposed system.
- **Chapter 3** presents the technical, operational, economic and schedule feasibility.
- **Chapter 4** lists the hardware, software, functional and non-functional requirements and describes every module.
- **Chapter 5** presents the architecture, data flow diagrams, ER diagram, database design and user interface design.
- **Chapter 6** describes the tools and technologies used.
- **Chapter 7** explains the implementation of each module with relevant code excerpts.
- **Chapter 8** presents the test strategy, test cases and results.
- **Chapter 9** lists future enhancements.
- **Chapter 10** concludes the report.

<div style="page-break-after: always;"></div>

# CHAPTER 2 — PROBLEM DEFINITION

## 2.1 Existing System

In the existing manual or semi-automated system, academic and administrative work is distributed as follows:

- **Attendance** is recorded by each faculty member in a paper register for every class. At the end of the month or semester, the totals are calculated by hand and shortage lists are prepared.
- **Examination marks** are entered by faculty into personal spreadsheets or mark sheets and handed to the office, which compiles them into result sheets.
- **Fees** are collected at the accounts counter. Cash payments are recorded in receipt books; UPI or bank transfers are noted separately and must be matched against bank statements.
- **Timetables** are prepared in spreadsheets or on paper. Clashes between a faculty member's classes, or two classes in the same room, are detected only by careful manual checking.
- **Announcements** are pinned on notice boards or forwarded through informal messaging groups.
- **Student information** (attendance, marks, dues) is not directly available to students; they must ask faculty or the office.

## 2.2 Limitations of the Existing System

**Table 2.1: Limitations of the Existing System**

| Sl. No. | Limitation | Effect |
|:---:|---|---|
| 1 | Records are kept in paper registers and separate spreadsheets | Data is scattered, duplicated and difficult to consolidate |
| 2 | Attendance percentages are calculated manually | Time-consuming, error-prone, and shortages are found late |
| 3 | Students cannot view their own attendance, marks or dues | Frequent queries to staff; students cannot act early |
| 4 | Marks are compiled from individual files | Risk of transcription errors and duplicate entries |
| 5 | Fee payments in cash and UPI are reconciled by hand | Unclear payment status; delays in confirming payments |
| 6 | Timetable clashes are checked manually | Double-booking of faculty or rooms is possible |
| 7 | Notices are posted only on boards | Students who are off campus miss announcements |
| 8 | No access control on shared spreadsheets | Any person with the file can view or alter sensitive data |
| 9 | No ready-made report for a student | Preparing a progress report requires collecting data from several sources |
| 10 | Routine questions must be answered by staff | Repeated effort for the same information |

## 2.3 Problem Statement

To design and develop a centralised, secure, web-based system that maintains the academic structure, people, timetables, attendance, examinations, results, fees and announcements of a college in a single database; gives each user — admin, faculty and student — access only to the functions and data appropriate to their role; presents students with live attendance analytics, results and fee status with an option to pay and to download a report; and reduces repetitive manual work for faculty and the administration office.

## 2.4 Proposed System

The proposed system, SCMS, replaces the registers and spreadsheets with a single MongoDB database accessed through a REST API and a browser-based interface. Its key characteristics are:

- **Single source of truth.** All records — departments, courses, subjects, faculty, students, timetables, attendance, exams, results, fees, payments and announcements — are stored in one database with relationships between them.
- **Role-based access.** Every user logs in, and the server checks the user's role and ownership before returning or modifying data. Faculty see only their own attendance sessions and their own subjects' exams and results; students see only their own records.
- **Automatic calculation.** Attendance percentages (overall, subject-wise and monthly), result percentages and fee totals are computed from stored records instead of being calculated by hand.
- **Validated data entry.** The system rejects duplicate attendance for the same subject and date, duplicate exam results, marks above the maximum, timetable clashes, and payments larger than the pending amount.
- **Controlled payments.** Students can initiate cash or UPI payments; a payment counts towards the fee only after the accounts office approves it.
- **Self-service for students.** Students can view announcements, timetable, attendance analytics, results and fees, pay fees and download a PDF report at any time.
- **Help chatbot.** A rule-based assistant answers common questions and links to the relevant page.

## 2.5 How the Proposed System Addresses the Limitations

**Table 2.2: Mapping of Limitations to Features of the Proposed System**

| Limitation (Table 2.1) | Feature in SCMS |
|---|---|
| 1 – Scattered records | Centralised MongoDB database with related collections |
| 2 – Manual attendance totals | Attendance stored per class; percentages computed automatically |
| 3 – No student access | Student portal: attendance analytics, results, report, fees |
| 4 – Mark compilation errors | Faculty enter results directly; duplicates and invalid marks rejected |
| 5 – Manual payment reconciliation | Payment records with status (pending verification, paid, rejected) and admin verification screen |
| 6 – Timetable clashes | Server-side clash detection for faculty, room and semester |
| 7 – Notices missed | Announcements module visible on every user's dashboard |
| 8 – No access control | JWT authentication and role/ownership checks on every API |
| 9 – No ready report | One-click PDF report generated from stored data |
| 10 – Repetitive queries | Rule-based help chatbot with links and live student figures |

## 2.6 Need for the Proposed System

The proposed system is needed to:

- reduce the time faculty and office staff spend on calculation and compilation;
- give students timely visibility of their attendance and dues so that problems can be corrected early;
- improve the accuracy and consistency of academic records through validation;
- protect sensitive student data through authentication and authorisation;
- provide a clear, auditable trail for every fee payment, including who verified it and when; and
- make college information available anywhere through a browser, including on mobile phones.

<div style="page-break-after: always;"></div>

# CHAPTER 3 — FEASIBILITY STUDY

A feasibility study examines whether the proposed system can be developed and used successfully with the available resources. The study was carried out under the following headings.

## 3.1 Technical Feasibility

Technical feasibility examines whether the technology needed to build and run the system is available and whether the team has the skills to use it.

- **Technology availability.** The system is built entirely on mature, widely used open-source technologies: React for the user interface, Node.js and Express for the server, and MongoDB as the database. All are free to use and have extensive official documentation.
- **Single language.** JavaScript is used on both the front end and the back end, which reduces the learning effort and allows code conventions to be shared.
- **Hardware.** The system runs on an ordinary desktop or laptop during development. In production, the server, database and static front end can run on a single modest machine or on a cloud host. Users need only a modern web browser.
- **Scalability.** The REST API is stateless (the login session is carried in a token), so additional server instances can be added if usage grows. MongoDB supports indexing; the system defines unique indexes on attendance, results and fee assignments to keep data consistent.
- **Security.** Mature libraries are available for password hashing (bcryptjs), token-based authentication (jsonwebtoken) and request validation (express-validator).
- **Report generation.** PDFKit allows PDF reports to be generated directly on the server without any external service.

**Conclusion:** the project is technically feasible.

## 3.2 Operational Feasibility

Operational feasibility examines whether the system will be accepted and used by its intended users.

- **Familiar interface.** The interface uses standard web elements — sidebar navigation, cards, tables, forms and dialogs — that users already know from everyday websites.
- **Role-specific screens.** Each user sees only the menu items relevant to their role, which keeps the interface simple. A student never sees administration screens, and faculty see only their own classes.
- **Minimal training.** Faculty need to learn only two main tasks — taking attendance and entering marks — and both follow the same pattern of selecting a class and filling a form.
- **Mobile access.** The layout adapts to phone screens, so students can check attendance and fees on their mobiles.
- **Help on every page.** The help chatbot answers common "how do I…" questions and links directly to the right page.
- **Gradual adoption.** The office can start with master data and attendance, and introduce online payments later. Cash payments continue to be supported.

**Conclusion:** the project is operationally feasible.

## 3.3 Economic Feasibility

Economic feasibility compares the cost of developing and operating the system with its benefits.

**Table 3.1: Cost Estimate of the Proposed System**

| Item | Description | Cost |
|---|---|---|
| Development software | Node.js, React, Vite, Express, MongoDB Community Edition, Visual Studio Code | Free (open source) |
| Libraries | Mongoose, jsonwebtoken, bcryptjs, express-validator, PDFKit, Axios, React Router | Free (open source) |
| Development hardware | Existing student laptops / college lab systems | No additional cost |
| Deployment (on campus) | Existing college server or lab machine | No additional cost |
| Deployment (cloud, optional) | Small cloud instance and managed MongoDB | Low recurring cost; free tiers available |
| Payment processing | UPI payments made directly to the college's UPI ID; no gateway is used | No gateway charges |
| Maintenance | Performed by the department / student developers | Staff time only |

**Benefits:**

- Reduction in staff time spent on attendance totals, mark compilation and payment reconciliation.
- Fewer errors in records and fewer disputes about attendance or payments.
- Faster communication of notices.
- Paper savings from fewer printed registers, notices and progress reports.

Because the system uses only free and open-source software and can run on existing hardware, the cost is very low compared with the benefits.

**Conclusion:** the project is economically feasible.

## 3.4 Schedule Feasibility

The project was planned so that it could be completed within one academic semester. The work was divided into phases, as shown in Table 3.2.

**Table 3.2: Project Schedule**

| Phase | Activities | Duration |
|---|---|---|
| 1 | Requirement study and feasibility analysis | 2 weeks |
| 2 | System design: architecture, database, DFD, ER diagram, UI layout | 2 weeks |
| 3 | Back-end development: models, APIs, authentication, validation | 4 weeks |
| 4 | Front-end development: layouts, pages, dashboards, charts | 4 weeks |
| 5 | Payments, reports, announcements and chatbot | 2 weeks |
| 6 | Testing, bug fixing and sample data | 2 weeks |
| 7 | Documentation and report preparation | 2 weeks |

**Conclusion:** the project could be completed within the available time.

## 3.5 Feasibility Summary

**Table 3.3: Feasibility Summary**

| Type of Feasibility | Key Finding | Result |
|---|---|---|
| Technical | Mature open-source stack; single language; runs on ordinary hardware | Feasible |
| Operational | Familiar, role-specific, mobile-friendly interface with built-in help | Feasible |
| Economic | No licence or gateway cost; runs on existing hardware | Feasible |
| Schedule | Fits within one semester using phased development | Feasible |

<div style="page-break-after: always;"></div>

# CHAPTER 4 — SYSTEM ANALYSIS & MODULES

## 4.1 Requirement Analysis

The requirements were identified by studying how attendance, examinations, fees and notices are handled in the existing system (Chapter 2) and by listing the tasks each type of user performs. The requirements were then grouped into hardware, software, functional and non-functional requirements, and the functional requirements were organised into modules.

## 4.2 Hardware Requirements

**Table 4.1: Hardware Requirements**

| Component | Development / Server Machine | Client (User) Machine |
|---|---|---|
| Processor | Dual-core 64-bit processor or higher | Any processor capable of running a modern browser |
| RAM | 4 GB minimum (8 GB recommended) | 2 GB or more |
| Storage | 2 GB free space for tools, dependencies and database | Not applicable |
| Display | 1366 × 768 or higher | Any; layout adapts down to mobile width (360 px) |
| Network | Local network or Internet connection | Internet / campus network connection |

## 4.3 Software Requirements

Only software actually used to build and run the system is listed.

**Table 4.2: Software Requirements**

| Category | Software | Version Used |
|---|---|---|
| Operating System | Windows 10/11, macOS or Linux | Any current version |
| Runtime | Node.js | 24.x |
| Database | MongoDB Community Server | 8.x |
| Back-end framework | Express | 5.2.1 |
| Object–document mapper | Mongoose | 9.8.0 |
| Front-end library | React / React DOM | 19.2.8 |
| Client-side routing | React Router DOM | 7.18.1 |
| HTTP client | Axios | 1.18.1 |
| Build tool / dev server | Vite | 8.1.5 |
| PDF generation | PDFKit | 0.17.2 |
| Code editor | Visual Studio Code | Current version |
| Browser | Google Chrome, Microsoft Edge, Firefox or Safari | Current version |

## 4.4 Functional Requirements

**Table 4.3: Functional Requirements**

| ID | Requirement | User |
|---|---|---|
| FR-01 | The system shall show a public Home page and About page without login | Visitor |
| FR-02 | The system shall allow a user to register and log in with e-mail and password | All |
| FR-03 | The system shall redirect a logged-in user to the dashboard for their role | All |
| FR-04 | The system shall allow a logged-in user to view their profile and change their password | All |
| FR-05 | The system shall allow the admin to create, view, update and delete departments, courses and subjects | Admin |
| FR-06 | The system shall allow the admin to create, view, update and delete faculty and student records | Admin |
| FR-07 | The system shall allow the admin to manage weekly timetable entries and reject clashes of faculty, room or semester | Admin |
| FR-08 | The system shall allow faculty and admin to record subject-wise attendance (Present/Absent/Late) for all eligible students of a course and semester | Faculty, Admin |
| FR-09 | The system shall show faculty only the attendance sessions they recorded, and allow them to edit or delete only those | Faculty |
| FR-10 | The system shall allow the admin to create, update and delete examinations | Admin |
| FR-11 | The system shall show faculty only the examinations of the subjects they teach | Faculty |
| FR-12 | The system shall allow faculty to add, edit and delete exam results only for their own subjects' exams and only for students of that exam's course | Faculty |
| FR-13 | The system shall allow the admin to manage all exam results | Admin |
| FR-14 | The system shall allow the admin to create fee structures and assign them to students | Admin |
| FR-15 | The system shall allow the admin to record payments received at the office | Admin |
| FR-16 | The system shall allow a student to view total, paid, pending and awaiting-verification amounts and the payment history of each fee | Student |
| FR-17 | The system shall allow a student to request a cash payment or start a UPI payment, and to submit the UPI transaction ID | Student |
| FR-18 | The system shall allow the admin to approve or reject payments submitted by students; only approved payments count as paid | Admin |
| FR-19 | The system shall show a student their overall, present/late/absent, subject-wise and monthly attendance using charts and tables | Student |
| FR-20 | The system shall show a student their exam results with percentage and grade | Student |
| FR-21 | The system shall allow a student to view an academic report and download it as a PDF | Student |
| FR-22 | The system shall allow faculty and admin to publish announcements with title, content and date | Faculty, Admin |
| FR-23 | The system shall allow faculty to edit or delete only their own announcements; the admin may remove any announcement | Faculty, Admin |
| FR-24 | The system shall show announcements to all logged-in users | All |
| FR-25 | The system shall provide a help chatbot that answers common questions using predefined rules | All, Visitor |
| FR-26 | The system shall show a student's timetable for their course and semester, and a faculty member's timetable for their classes | Student, Faculty |

## 4.5 Non-Functional Requirements

**Table 4.4: Non-Functional Requirements**

| Category | Requirement |
|---|---|
| Usability | Consistent layout (sidebar, top bar, cards, tables, dialogs) across all screens; success and error messages shown as notifications; forms show field-level validation messages |
| Responsiveness | All screens usable on mobile width without horizontal page scrolling; sidebar collapses into a menu button |
| Performance | List screens are paginated (10 records per page by default); dashboard statistics load with a single request per figure; attendance analytics are computed in one database query per student |
| Security | Passwords stored only as bcrypt hashes; every protected API requires a valid JWT; role and ownership are checked on the server, not only hidden in the interface |
| Privacy | A student's attendance, results, fees and report are retrieved using the identity in the token, never from an ID supplied by the browser |
| Reliability | Unique indexes prevent duplicate attendance, results and fee assignments; amounts are recalculated on every payment change |
| Maintainability | Back end organised into routes, middleware, controllers, services and models; front end organised into pages, components, hooks and API modules |
| Portability | Runs on Windows, macOS and Linux; front end works in all modern browsers |
| Accuracy | Charts and reports use only stored data; no values are hard-coded |

## 4.6 User Roles and Access Matrix

The system defines three roles in the `User` collection: `admin`, `faculty` and `student`. Table 4.5 summarises the access given to each role. These rules are enforced by the back end (see Section 7.6).

**Table 4.5: Role-Based Access Matrix**

| Function | Visitor | Student | Faculty | Admin |
|---|:---:|:---:|:---:|:---:|
| Home / About pages, chatbot | ✔ | ✔ | ✔ | ✔ |
| Dashboard, profile, change password | – | ✔ | ✔ | ✔ |
| Read announcements | – | ✔ | ✔ | ✔ |
| Post / edit / delete announcements | – | – | Own only | All |
| Departments, courses, subjects (manage) | – | – | – | ✔ |
| Faculty and student records (manage) | – | – | – | ✔ |
| Timetable (manage) | – | – | – | ✔ |
| Own timetable (view) | – | ✔ | ✔ | – |
| Attendance sessions | – | – | Own only | All |
| Exams | – | – | View own subjects | Manage all |
| Exam results | – | – | Own subjects | Manage all |
| Fee structures and student fees (manage) | – | – | – | ✔ |
| Verify student payments | – | – | – | ✔ |
| Own attendance analytics, results, report, fees, payments | – | ✔ | – | – |

## 4.7 Module Description

The system is divided into the following modules. Each module is described in terms of its purpose, users, inputs, processing, outputs, validations and database interaction.

### 4.7.1 Public Website Module

**Table 4.6: Description of the Public Website Module**

| Aspect | Description |
|---|---|
| Purpose | Present the institution and the portal to visitors before login |
| Users | Visitors and logged-in users |
| Inputs | None (page navigation) |
| Processing | Fetches institution details (name, tagline, about text, contact details) from server configuration, and counts of departments, courses, faculty and students from the database |
| Outputs | Home page with summary figures, feature overview and department list; About page with description, contact details, intended users and departments |
| Validations | Only aggregate counts and department names are exposed; no personal data is returned |
| Database interaction | Read-only: `departments`, and counts of `courses`, `subjects`, `faculties`, `students` |

### 4.7.2 Authentication and Profile Module

**Table 4.7: Description of the Authentication and Profile Module**

| Aspect | Description |
|---|---|
| Purpose | Register users, log them in securely and maintain their profile |
| Users | All |
| Inputs | First name, last name, e-mail, password, role (registration); e-mail and password (login); current and new password (change password) |
| Processing | On registration the password is hashed with bcrypt before saving. On login the password is compared with the hash and a JWT containing the user ID and role is issued. The front end stores the token and sends it with every request |
| Outputs | Access token and user profile; redirect to the role dashboard |
| Validations | Names 2–50 characters; valid e-mail; password at least 6 characters; e-mail must be unique; invalid credentials rejected with a generic message |
| Database interaction | `users` (create, read, update `lastLogin` and password) |

### 4.7.3 Academic Structure Module (Departments, Courses, Subjects)

**Table 4.8: Description of the Academic Structure Module (Departments, Courses, Subjects)**

| Aspect | Description |
|---|---|
| Purpose | Maintain the institution's departments, the courses each department offers and the subjects of each course and semester |
| Users | Admin (manage); all logged-in users (read, for selection lists) |
| Inputs | Department code, name, description, e-mail, phone, status; course code, name, duration, number of semesters, description, status; subject code, name, semester, credits, description, status |
| Processing | Create, list (paginated, searchable), update and delete operations through a shared CRUD service |
| Outputs | Lists and forms for each entity |
| Validations | Department code and name unique; course code and name unique; subject code and name unique; required fields checked |
| Database interaction | `departments`, `courses`, `subjects` |

### 4.7.4 Faculty Management Module

**Table 4.9: Description of the Faculty Management Module**

| Aspect | Description |
|---|---|
| Purpose | Maintain faculty records and link them to login accounts |
| Users | Admin |
| Inputs | Department, employee ID, name, e-mail, phone, gender, qualification, specialisation, experience, joining date, salary, address, status |
| Processing | CRUD operations. A faculty login is linked to the faculty record through the `user` reference or a matching e-mail address |
| Outputs | Faculty list with search and filters; faculty form |
| Validations | Employee ID and e-mail unique; valid Indian mobile number; required fields |
| Database interaction | `faculties` (and `users` for login linkage) |

### 4.7.5 Student Management Module

**Table 4.10: Description of the Student Management Module**

| Aspect | Description |
|---|---|
| Purpose | Maintain student records and link them to login accounts |
| Users | Admin (manage); faculty (read, for attendance and results) |
| Inputs | Department, course, student ID, name, e-mail, phone, gender, date of birth, admission date, semester, guardian name and phone, address, status |
| Processing | CRUD operations; the student list is available only to admin and faculty |
| Outputs | Student list with search and filters; student form |
| Validations | Student ID (3–20 characters) and e-mail unique; valid phone numbers; required fields |
| Database interaction | `students` (and `users` for login linkage) |

### 4.7.6 Timetable Module

**Table 4.11: Description of the Timetable Module**

| Aspect | Description |
|---|---|
| Purpose | Maintain the weekly class schedule and show each user their timetable |
| Users | Admin (manage); faculty and students (view own) |
| Inputs | Department, course, semester, subject, faculty, day, start time, end time, room number, status |
| Processing | Before saving, the system checks the department–course–subject–faculty relationships and detects clashes. Students see entries for their course and semester; faculty see entries assigned to them |
| Outputs | Timetable list for admin; weekly day-wise view for faculty and students |
| Validations | Course must belong to department; subject to course; faculty to department; semester valid for the course; rejects "Faculty already has another class at this time", "Room is already occupied" and "Another class already exists for this semester" |
| Database interaction | `timetables` (read `departments`, `courses`, `subjects`, `faculties`) |

### 4.7.7 Attendance Module

**Table 4.12: Description of the Attendance Module**

| Aspect | Description |
|---|---|
| Purpose | Record subject-wise attendance for each class session |
| Users | Faculty (own sessions), Admin (all sessions) |
| Inputs | Department, course, subject, faculty, semester, date, remarks, and a status (Present, Absent or Late) for each eligible student |
| Processing | The form lists all students of the selected department, course and semester. On save, one attendance session and one record per student are created. For faculty users the server always sets the session's faculty to the logged-in faculty member and limits listing, viewing, editing and deletion to their own sessions |
| Outputs | Attendance session list with student counts; session edit form |
| Validations | One session per subject, faculty and date; no duplicate students in a session; all students must exist; department–course–subject–faculty consistency |
| Database interaction | `attendances`, `attendancerecords` (read `students`, `faculties`) |

### 4.7.8 Attendance Analytics Module

**Table 4.13: Description of the Attendance Analytics Module**

| Aspect | Description |
|---|---|
| Purpose | Show a student their attendance in a clear, visual form |
| Users | Student |
| Inputs | None (identity taken from the login token) |
| Processing | Retrieves all attendance records of the student with their session date and subject, and computes: total classes, attended classes (Present + Late), absences, overall percentage, subject-wise totals and percentages, and month-wise totals and percentages. A standing label is derived from the percentage relative to a 75 % target |
| Outputs | Headline percentage with meter and standing ("On track", "Needs attention", "At risk"); present/late/absent bar with legend; subject-wise bar chart; monthly column chart; table view for each chart; list of class records |
| Validations | Only the logged-in student's records are read; if no student record is linked to the account a clear message is shown |
| Database interaction | Read `attendancerecords` with `attendances` and `subjects` |

### 4.7.9 Examination Module

**Table 4.14: Description of the Examination Module**

| Aspect | Description |
|---|---|
| Purpose | Schedule examinations for subjects |
| Users | Admin (manage); Faculty (view exams of own subjects) |
| Inputs | Department, course, subject, faculty, exam name, exam type (Internal, External, Practical), semester, exam date, maximum marks, description, status |
| Processing | Admin performs CRUD. For faculty, the list is restricted to exams assigned to them or for subjects they teach according to the timetable; the screen is read-only |
| Outputs | Exam list with subject, date, maximum marks and status |
| Validations | Maximum marks greater than zero; valid exam type; course–department and subject–course consistency; semester valid for the course |
| Database interaction | `exams` (read `timetables` for faculty scope) |

### 4.7.10 Exam Result Module

**Table 4.15: Description of the Exam Result Module**

| Aspect | Description |
|---|---|
| Purpose | Record marks obtained by students in examinations |
| Users | Admin (all exams); Faculty (own subjects' exams) |
| Inputs | Exam, student, marks obtained, grade, remarks |
| Processing | The exam list offered to faculty contains only their exams. After an exam is chosen, the student list is filtered to students of that exam's course, and the maximum marks are shown. The server re-checks the exam's ownership before any other validation |
| Outputs | Result list with student, exam, subject, marks, grade and remarks |
| Validations | Exam must be in the user's scope; student must be enrolled in the exam's course; marks between 0 and the exam's maximum; only one result per student per exam |
| Database interaction | `examresults` (read `exams`, `students`, `timetables`) |

### 4.7.11 Fee Management Module

**Table 4.16: Description of the Fee Management Module**

| Aspect | Description |
|---|---|
| Purpose | Define fee structures and assign fees to students |
| Users | Admin |
| Inputs | Course, semester, academic year, tuition fee, exam fee, library fee, other fee, total; student and fee structure for assignment; payments received at the office |
| Processing | On every change, paid amount, pending amount and status (Pending, Partial, Paid) are recalculated from the payments that have status "Success". Payments recorded by the admin are stored as successful immediately |
| Outputs | Fee structure list; student fee list with total, paid, pending and status, and a count of payments waiting for verification |
| Validations | Amounts non-negative; one fee structure per course, semester and academic year; one assignment per student and fee structure; paid amount cannot exceed total |
| Database interaction | `feestructures`, `studentfees` |

### 4.7.12 Fee Payment Module (Student)

**Table 4.17: Description of the Fee Payment Module (Student)**

| Aspect | Description |
|---|---|
| Purpose | Allow students to pay fees by cash or UPI, with verification by the accounts office |
| Users | Student (initiate), Admin (verify) |
| Inputs | Fee, amount and payment mode (Cash or UPI); UPI transaction ID (UTR); approve/reject decision by admin |
| Processing | **Cash:** a payment request with status *Pending verification* and a unique reference is created; the student pays at the office. **UPI:** a payment with status *Initiated* is created and a standard `upi://pay` link with the college's UPI ID, amount and reference is returned; after paying, the student submits the UTR and the status becomes *Pending verification*. **Admin:** approves (status *Success*, amount counted as paid) or rejects (status *Rejected*). Students may cancel open requests |
| Outputs | Fee cards with figures, progress bar and payment history; UPI payment details and "Open UPI app" link; verification dialog for the admin |
| Validations | Only Cash or UPI for students; UPI offered only if a UPI ID is configured; amount greater than zero and not more than pending amount minus open requests; UTR 8–30 letters or digits and not previously used; approval cannot exceed the pending amount; a student can act only on their own fees |
| Database interaction | `studentfees` (embedded `payments` array) |

### 4.7.13 Student Report Module

**Table 4.18: Description of the Student Report Module**

| Aspect | Description |
|---|---|
| Purpose | Give the student a consolidated academic report and a downloadable PDF |
| Users | Student |
| Inputs | None (identity taken from the login token) |
| Processing | Collects the student profile, results summary and list, attendance summary and subject-wise figures, and fee summary. The same data is rendered on screen and, on request, into an A4 PDF on the server |
| Outputs | Report screen; PDF file named `report-<StudentID>-<date>.pdf` |
| Validations | Only the logged-in student's data is used |
| Database interaction | Read `students`, `departments`, `courses`, `examresults`, `exams`, `subjects`, `attendancerecords`, `attendances`, `studentfees`, `feestructures` |

### 4.7.14 Announcements Module

**Table 4.19: Description of the Announcements Module**

| Aspect | Description |
|---|---|
| Purpose | Publish notices to all users |
| Users | Faculty and Admin (publish); all logged-in users (read) |
| Inputs | Title, content, date |
| Processing | The author's user ID (and faculty record for faculty authors) is stored. Each announcement returned to the browser carries a flag indicating whether the current user may manage it. Faculty can filter to "My posts" |
| Outputs | Announcement list with date and author; latest three announcements on dashboards |
| Validations | Title required, maximum 150 characters; content required, maximum 5000 characters; valid date; faculty may edit or delete only their own posts |
| Database interaction | `announcements` (read `users`, `faculties`) |

### 4.7.15 Help Chatbot Module

**Table 4.20: Description of the Help Chatbot Module**

| Aspect | Description |
|---|---|
| Purpose | Answer common questions about using the portal without involving staff |
| Users | Visitors and all logged-in users |
| Inputs | A free-text question (up to 500 characters) or a suggested question |
| Processing | The question is normalised and matched against weighted keyword lists for intents such as attendance, fees, payment, results/report, announcements, timetable, contact, account and about. The best-scoring intent produces a role-specific answer with links. For students, the answer includes live figures such as attendance percentage and pending fees. No AI or external service is used |
| Outputs | Answer text, links to relevant pages, and suggested questions for the user's role |
| Validations | Message required and limited to 500 characters; works with or without login |
| Database interaction | Read-only: `announcements`, and the student's attendance and fee data when the user is a student |

### 4.7.16 Dashboard Module

**Table 4.21: Description of the Dashboard Module**

| Aspect | Description |
|---|---|
| Purpose | Provide each role with an overview and shortcuts |
| Users | All logged-in users |
| Inputs | None |
| Processing | Admin dashboard shows counts of departments, courses, subjects, faculty and students, and quick actions. Faculty dashboard shows shortcuts to announcements, timetable, attendance, exams and exam results with the latest announcements. Student dashboard shows attendance percentage, overall result, pending fees, shortcuts, latest announcements and a report download button |
| Outputs | Role-specific dashboard |
| Validations | Data shown is limited by the same role rules as the individual modules |
| Database interaction | Read-only, through the respective module APIs |

<div style="page-break-after: always;"></div>

# CHAPTER 5 — SYSTEM DESIGN

## 5.1 System Architecture

SCMS follows a **three-tier client–server architecture**:

1. **Presentation tier** — a React single-page application running in the user's browser. It renders the public pages and the role-specific dashboards, and communicates with the server only through HTTP requests to the REST API.
2. **Application tier** — a Node.js/Express REST API. It authenticates requests, enforces role and ownership rules, validates input, applies business logic (attendance analytics, fee calculation, payment workflow, report generation, chatbot rules) and returns JSON or PDF responses.
3. **Data tier** — a MongoDB database accessed through Mongoose models, holding all application data in fourteen collections.

```mermaid
flowchart LR
    subgraph Client["Presentation Tier — Browser"]
        UI["React SPA<br/>Public pages · Dashboards<br/>Charts · Chatbot widget"]
    end
    subgraph Server["Application Tier — Node.js / Express"]
        MW["Middleware<br/>CORS · JSON parser · Auth (JWT) · Roles · Validation"]
        CTRL["Controllers"]
        SVC["Services<br/>Business logic · Access scope<br/>Fee totals · Payments · PDF · Chatbot rules"]
        MW --> CTRL --> SVC
    end
    subgraph Data["Data Tier"]
        DB[("MongoDB<br/>14 collections")]
    end
    UI -- "HTTPS requests (JSON)<br/>Authorization: Bearer token" --> MW
    SVC -- "JSON / PDF responses" --> UI
    SVC -- "Mongoose queries" --> DB
    DB -- "Documents" --> SVC
```

**Figure 5.1: Three-Tier Architecture of SCMS**

Inside the application tier, every request passes through a fixed sequence of layers. Figure 5.2 shows this request-processing pipeline.

```mermaid
flowchart TB
    R["HTTP request<br/>/api/v1/..."] --> RT["Router<br/>(routes/*.routes.js)"]
    RT --> A{"auth middleware<br/>valid JWT?"}
    A -- "No" --> E401["401 Unauthorized"]
    A -- "Yes" --> RO{"roles middleware<br/>role allowed?"}
    RO -- "No" --> E403["403 Forbidden"]
    RO -- "Yes" --> V{"validate middleware<br/>input valid?"}
    V -- "No" --> E400["400 Validation failed"]
    V -- "Yes" --> C["Controller"]
    C --> S["Service<br/>scope / ownership check<br/>business rules"]
    S --> M["Mongoose model"] --> DB[("MongoDB")]
    S -- "ApiError" --> EH["Error handler<br/>status + message"]
    S --> OK["200 / 201 JSON or PDF"]
```

**Figure 5.2: Request-Processing Pipeline in the Back End**

## 5.2 Data Flow Diagrams

The data flow diagrams use the following notation: rectangles are **external entities**, circles are **processes**, cylinders are **data stores**, and arrows are **labelled data flows**.

### 5.2.1 Level 0 DFD (Context Diagram)

At Level 0 the complete system is shown as a single process with its four external entities.

```mermaid
flowchart LR
    V["Visitor"]
    S["Student"]
    F["Faculty"]
    A["Admin"]
    P0(("0.0<br/>Smart College<br/>Management<br/>System"))

    V -- "Login credentials, registration details, help questions" --> P0
    P0 -- "Institution information, chatbot answers, access token" --> V

    S -- "Credentials, payment requests, UPI transaction ID, help questions" --> P0
    P0 -- "Announcements, timetable, attendance analytics, results, fee status, UPI payment link, PDF report" --> S

    F -- "Attendance, exam results, announcements" --> P0
    P0 -- "Own attendance sessions, exams of own subjects, results, timetable, announcements" --> F

    A -- "Master data, timetable, exams, fee structures, fee assignments, payment decisions, announcements" --> P0
    P0 -- "Records lists, dashboard statistics, payments awaiting verification" --> A
```

**Figure 5.3: Level 0 Data Flow Diagram (Context Diagram)**

### 5.2.2 Level 1 DFD

Level 1 decomposes the system into its ten major processes and twelve data stores. All inputs and outputs are consistent with Figure 5.3.

```mermaid
flowchart LR
    V["Visitor"]
    S["Student"]
    F["Faculty"]
    A["Admin"]

    P1(("1.0<br/>Provide Public<br/>Information"))
    P2(("2.0<br/>Authenticate<br/>User"))
    P3(("3.0<br/>Maintain Master<br/>Records"))
    P4(("4.0<br/>Maintain<br/>Timetable"))
    P5(("5.0<br/>Record<br/>Attendance"))
    P6(("6.0<br/>Manage Exams<br/>& Results"))
    P7(("7.0<br/>Manage Fees<br/>& Payments"))
    P8(("8.0<br/>Generate Student<br/>Analytics & Report"))
    P9(("9.0<br/>Manage<br/>Announcements"))
    P10(("10.0<br/>Answer Help<br/>Queries"))

    D1[("D1 Users")]
    D2[("D2 Departments,<br/>Courses, Subjects")]
    D3[("D3 Faculties")]
    D4[("D4 Students")]
    D5[("D5 Timetables")]
    D6[("D6 Attendance<br/>Sessions")]
    D7[("D7 Attendance<br/>Records")]
    D8[("D8 Exams")]
    D9[("D9 Exam Results")]
    D10[("D10 Fee Structures")]
    D11[("D11 Student Fees<br/>& Payments")]
    D12[("D12 Announcements")]

    V -- "page request" --> P1
    P1 -- "institution info, counts" --> V
    D2 -- "departments" --> P1
    D3 -- "faculty count" --> P1
    D4 -- "student count" --> P1

    V & S & F & A -- "credentials" --> P2
    P2 -- "token, profile" --> S & F & A
    P2 <-- "user record" --> D1

    A -- "department, course, subject, faculty, student details" --> P3
    P3 -- "saved records" --> D2 & D3 & D4

    A -- "timetable entry" --> P4
    P4 -- "validated entry" --> D5
    D5 -- "weekly schedule" --> P4
    P4 -- "own timetable" --> S & F

    F -- "attendance sheet" --> P5
    P5 -- "session" --> D6
    P5 -- "student status records" --> D7
    D4 -- "eligible students" --> P5
    P5 -- "own sessions" --> F

    A -- "exam details" --> P6
    F -- "marks, grade" --> P6
    D5 -- "subjects taught" --> P6
    P6 -- "exam" --> D8
    P6 -- "result" --> D9
    P6 -- "exams, results of own subjects" --> F

    A -- "fee structure, assignment, payment decision" --> P7
    S -- "payment request, UTR" --> P7
    P7 -- "structure" --> D10
    P7 <-- "fee, payments" --> D11
    P7 -- "UPI link, payment status" --> S
    P7 -- "payments awaiting verification" --> A

    D4 -- "profile" --> P8
    D7 -- "attendance records" --> P8
    D9 -- "results" --> P8
    D11 -- "fees" --> P8
    P8 -- "analytics, report, PDF" --> S

    F & A -- "announcement" --> P9
    P9 <-- "announcements" --> D12
    P9 -- "announcement list" --> S & F

    V & S -- "question" --> P10
    D12 -- "latest announcement" --> P10
    D7 -- "attendance figures" --> P10
    D11 -- "fee figures" --> P10
    P10 -- "answer, links" --> V & S
```

**Figure 5.4: Level 1 Data Flow Diagram**

**Table 5.1: Processes of the Level 1 DFD**

| Process | Name | Description |
|---|---|---|
| 1.0 | Provide Public Information | Returns institution details, aggregate counts and department list for the public pages |
| 2.0 | Authenticate User | Registers users, verifies credentials, issues JWT, returns profile |
| 3.0 | Maintain Master Records | Admin CRUD for departments, courses, subjects, faculty and students |
| 4.0 | Maintain Timetable | Validates and stores timetable entries; returns each user's timetable |
| 5.0 | Record Attendance | Creates, lists, edits and deletes attendance sessions within the user's scope |
| 6.0 | Manage Exams & Results | Admin manages exams; faculty view own exams and manage results within scope |
| 7.0 | Manage Fees & Payments | Fee structures, assignments, student payment requests and admin verification |
| 8.0 | Generate Student Analytics & Report | Computes attendance analytics, result summary, fee summary and PDF report |
| 9.0 | Manage Announcements | Publishes and maintains announcements with ownership rules |
| 10.0 | Answer Help Queries | Matches questions to rules and returns answers with links and live figures |

### 5.2.3 Level 2 DFD — Process 5.0 Record Attendance

```mermaid
flowchart LR
    F["Faculty"]
    D1[("D1 Users")]
    D3[("D3 Faculties")]
    D4[("D4 Students")]
    D6[("D6 Attendance Sessions")]
    D7[("D7 Attendance Records")]

    P51(("5.1<br/>Resolve Faculty<br/>Scope"))
    P52(("5.2<br/>Load Eligible<br/>Students"))
    P53(("5.3<br/>Validate<br/>Session"))
    P54(("5.4<br/>Save Session<br/>& Records"))
    P55(("5.5<br/>List / Edit<br/>Own Sessions"))

    F -- "token" --> P51
    D1 -- "account e-mail" --> P51
    D3 -- "faculty record" --> P51
    P51 -- "faculty ID" --> P54
    P51 -- "faculty ID" --> P55

    F -- "department, course, semester" --> P52
    D4 -- "students of course & semester" --> P52
    P52 -- "student list" --> F

    F -- "subject, date, statuses" --> P53
    D6 -- "existing sessions" --> P53
    P53 -- "valid session" --> P54
    P54 -- "session" --> D6
    P54 -- "one record per student" --> D7

    D6 -- "sessions of this faculty" --> P55
    D7 -- "records" --> P55
    P55 -- "session list, details" --> F
```

**Figure 5.5: Level 2 DFD — Record Attendance (Process 5.0)**

### 5.2.4 Level 2 DFD — Process 6.0 Manage Exams & Results (Faculty)

```mermaid
flowchart LR
    F["Faculty"]
    D3[("D3 Faculties")]
    D4[("D4 Students")]
    D5[("D5 Timetables")]
    D8[("D8 Exams")]
    D9[("D9 Exam Results")]

    P61(("6.1<br/>Resolve Exam<br/>Scope"))
    P62(("6.2<br/>List Exams of<br/>Own Subjects"))
    P63(("6.3<br/>Validate<br/>Result"))
    P64(("6.4<br/>Save / Update /<br/>Delete Result"))

    F -- "token" --> P61
    D3 -- "faculty record" --> P61
    D5 -- "subjects taught" --> P61
    P61 -- "scope (faculty, subjects)" --> P62
    P61 -- "scope" --> P63
    D8 -- "exams" --> P62
    P62 -- "exams of own subjects" --> F

    F -- "exam, student, marks, grade" --> P63
    D8 -- "exam (course, max marks)" --> P63
    D4 -- "student course" --> P63
    D9 -- "existing results" --> P63
    P63 -- "valid result" --> P64
    P64 -- "result" --> D9
    P64 -- "confirmation" --> F
```

**Figure 5.6: Level 2 DFD — Manage Exam Results (Process 6.0)**

### 5.2.5 Level 2 DFD — Process 7.0 Manage Fees & Payments

```mermaid
flowchart LR
    S["Student"]
    A["Admin"]
    D10[("D10 Fee Structures")]
    D11[("D11 Student Fees & Payments")]

    P71(("7.1<br/>Assign Fee"))
    P72(("7.2<br/>Request<br/>Payment"))
    P73(("7.3<br/>Generate UPI<br/>Payment Link"))
    P74(("7.4<br/>Submit<br/>UTR"))
    P75(("7.5<br/>Verify<br/>Payment"))
    P76(("7.6<br/>Recalculate<br/>Totals"))

    A -- "student, fee structure" --> P71
    D10 -- "total amount" --> P71
    P71 -- "fee record" --> D11

    S -- "fee, amount, mode (Cash / UPI)" --> P72
    D11 -- "pending amount, open requests" --> P72
    P72 -- "payment (Pending verification / Initiated)" --> D11
    P72 -- "UPI payment" --> P73
    P73 -- "upi:// link, payee, reference" --> S
    P72 -- "cash reference" --> S

    S -- "UPI transaction ID" --> P74
    P74 -- "payment → Pending verification" --> D11

    D11 -- "payments awaiting verification" --> A
    A -- "approve / reject" --> P75
    P75 -- "payment → Success / Rejected" --> P76
    P76 -- "paid, pending, status" --> D11
    D11 -- "fee status, history" --> S
```

**Figure 5.7: Level 2 DFD — Manage Fees & Payments (Process 7.0)**

## 5.3 Entity–Relationship Diagram

The ER diagram (Figure 5.8) is derived directly from the Mongoose models in `backend/src/models`. Each entity corresponds to a MongoDB collection, except **PAYMENT**, which is stored as an embedded array inside **STUDENT_FEE**. `PK` marks the primary key (`_id`) and `FK` marks references to other collections.

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String firstName
        String lastName
        String email UK
        String password
        String role
        String status
        Date lastLogin
    }
    DEPARTMENT {
        ObjectId _id PK
        String departmentCode UK
        String departmentName UK
        String email
        String phone
        ObjectId hod FK
        String status
    }
    COURSE {
        ObjectId _id PK
        ObjectId department FK
        String courseCode
        String courseName
        Number duration
        Number semesterCount
        String status
    }
    SUBJECT {
        ObjectId _id PK
        ObjectId department FK
        ObjectId course FK
        String subjectCode
        String subjectName
        Number semester
        Number credits
    }
    FACULTY {
        ObjectId _id PK
        ObjectId department FK
        ObjectId user FK
        String employeeId UK
        String firstName
        String lastName
        String email UK
        String qualification
    }
    STUDENT {
        ObjectId _id PK
        ObjectId department FK
        ObjectId course FK
        ObjectId user FK
        String studentId UK
        String firstName
        String lastName
        String email UK
        Number semester
    }
    TIMETABLE {
        ObjectId _id PK
        ObjectId department FK
        ObjectId course FK
        ObjectId subject FK
        ObjectId faculty FK
        Number semester
        String day
        String startTime
        String endTime
        String roomNumber
    }
    ATTENDANCE {
        ObjectId _id PK
        ObjectId department FK
        ObjectId course FK
        ObjectId subject FK
        ObjectId faculty FK
        Number semester
        Date attendanceDate
    }
    ATTENDANCE_RECORD {
        ObjectId _id PK
        ObjectId attendance FK
        ObjectId student FK
        String status
    }
    EXAM {
        ObjectId _id PK
        ObjectId department FK
        ObjectId course FK
        ObjectId subject FK
        ObjectId faculty FK
        String examName
        String examType
        Date examDate
        Number maxMarks
    }
    EXAM_RESULT {
        ObjectId _id PK
        ObjectId exam FK
        ObjectId student FK
        Number marksObtained
        String grade
    }
    FEE_STRUCTURE {
        ObjectId _id PK
        ObjectId course FK
        Number semester
        String academicYear
        Number totalAmount
    }
    STUDENT_FEE {
        ObjectId _id PK
        ObjectId student FK
        ObjectId feeStructure FK
        Number totalAmount
        Number paidAmount
        Number pendingAmount
        String status
    }
    PAYMENT {
        ObjectId _id PK
        Number amount
        String paymentMode
        String status
        String reference
        String transactionId
        ObjectId requestedBy FK
        ObjectId verifiedBy FK
    }
    ANNOUNCEMENT {
        ObjectId _id PK
        String title
        String content
        Date announcementDate
        ObjectId createdBy FK
        ObjectId faculty FK
    }

    DEPARTMENT ||--o{ COURSE : offers
    DEPARTMENT ||--o{ SUBJECT : owns
    COURSE ||--o{ SUBJECT : contains
    DEPARTMENT ||--o{ FACULTY : employs
    FACULTY |o--o{ DEPARTMENT : "heads (hod)"
    DEPARTMENT ||--o{ STUDENT : has
    COURSE ||--o{ STUDENT : enrols
    USER |o--o| FACULTY : "logs in as"
    USER |o--o| STUDENT : "logs in as"
    COURSE ||--o{ TIMETABLE : scheduled
    SUBJECT ||--o{ TIMETABLE : "taught in"
    FACULTY ||--o{ TIMETABLE : teaches
    SUBJECT ||--o{ ATTENDANCE : "session for"
    FACULTY ||--o{ ATTENDANCE : records
    ATTENDANCE ||--|{ ATTENDANCE_RECORD : contains
    STUDENT ||--o{ ATTENDANCE_RECORD : "marked in"
    SUBJECT ||--o{ EXAM : "examined by"
    FACULTY ||--o{ EXAM : "assigned to"
    EXAM ||--o{ EXAM_RESULT : produces
    STUDENT ||--o{ EXAM_RESULT : obtains
    COURSE ||--o{ FEE_STRUCTURE : "charged by"
    FEE_STRUCTURE ||--o{ STUDENT_FEE : "assigned as"
    STUDENT ||--o{ STUDENT_FEE : owes
    STUDENT_FEE ||--o{ PAYMENT : "embeds"
    USER ||--o{ PAYMENT : "requests / verifies"
    USER ||--o{ ANNOUNCEMENT : posts
    FACULTY |o--o{ ANNOUNCEMENT : authors
```

**Figure 5.8: Entity–Relationship Diagram of SCMS**

**Table 5.2: Relationships and Cardinalities**

| Relationship | Cardinality | Implemented By |
|---|---|---|
| Department offers Course | 1 : N | `courses.department` |
| Course contains Subject | 1 : N | `subjects.course` |
| Department employs Faculty | 1 : N | `faculties.department` |
| Faculty heads Department | 1 : N (optional) | `departments.hod` |
| Course enrols Student | 1 : N | `students.course` |
| User logs in as Faculty / Student | 1 : 0..1 | `faculties.user`, `students.user` (or matching e-mail) |
| Subject / Faculty in Timetable | 1 : N each | `timetables.subject`, `timetables.faculty` |
| Attendance session contains Records | 1 : N (at least one) | `attendancerecords.attendance` |
| Student marked in Attendance Records | 1 : N | `attendancerecords.student` |
| Exam produces Results | 1 : N | `examresults.exam` |
| Student obtains Results | 1 : N | `examresults.student` |
| Course has Fee Structures | 1 : N | `feestructures.course` |
| Fee Structure assigned as Student Fees | 1 : N | `studentfees.feeStructure` |
| Student owes Student Fees | 1 : N | `studentfees.student` |
| Student Fee embeds Payments | 1 : N | `studentfees.payments[]` |
| User posts Announcements | 1 : N | `announcements.createdBy` |

## 5.4 Database Design

The database is a MongoDB database. Each collection is documented below in the format *Column Name, Data Type, Constraints*. Every collection also contains the fields `createdAt` and `updatedAt` (Date), which Mongoose maintains automatically; they are listed once in each table as "timestamps". `ObjectId` references are foreign keys to the named collection.

**Table 5.3: users**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| firstName | String | Required, trimmed |
| lastName | String | Required, trimmed |
| email | String | Required, unique, lowercase |
| password | String | Required; stored as bcrypt hash |
| role | String | Enum: admin, faculty, student; default student |
| status | String | Enum: active, inactive, suspended; default active |
| profileImage | String | Default "" |
| isEmailVerified | Boolean | Default false |
| lastLogin | Date | Default null; updated on login |
| createdAt, updatedAt | Date | Timestamps |

**Table 5.4: departments**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| departmentCode | String | Required, unique, uppercase |
| departmentName | String | Required, unique |
| description | String | Default "" |
| email | String | Lowercase, default "" |
| phone | String | Default "" |
| hod | ObjectId | Foreign key → faculties; default null |
| status | String | Enum: active, inactive, suspended; default active |
| createdAt, updatedAt | Date | Timestamps |

**Table 5.5: courses**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| department | ObjectId | Required; foreign key → departments |
| courseCode | String | Required, uppercase; unique (application check) |
| courseName | String | Required; unique (application check) |
| duration | Number | Required, minimum 1 (years) |
| semesterCount | Number | Required, minimum 1 |
| description | String | Default "" |
| status | String | Enum: ACTIVE, INACTIVE; default ACTIVE |
| createdAt, updatedAt | Date | Timestamps |

**Table 5.6: subjects**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| department | ObjectId | Required; foreign key → departments |
| course | ObjectId | Required; foreign key → courses |
| subjectCode | String | Required, uppercase; unique (application check) |
| subjectName | String | Required; unique (application check) |
| semester | Number | Required, minimum 1 |
| credits | Number | Required, minimum 1 |
| description | String | Default "" |
| status | String | Enum: active, inactive, suspended; default active |
| createdAt, updatedAt | Date | Timestamps |

**Table 5.7: faculties**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| department | ObjectId | Required; foreign key → departments |
| user | ObjectId | Foreign key → users; default null |
| employeeId | String | Required, unique, uppercase |
| firstName | String | Required |
| lastName | String | Required |
| email | String | Required, unique, lowercase |
| phone | String | Required |
| gender | String | Required; enum: MALE, FEMALE, OTHER |
| qualification | String | Required |
| specialization | String | Default "" |
| experience | Number | Default 0, minimum 0 |
| joiningDate | Date | Required |
| salary | Number | Default 0, minimum 0 |
| address | String | Default "" |
| status | String | Enum: active, inactive, suspended; default active |
| createdAt, updatedAt | Date | Timestamps |

**Table 5.8: students**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| department | ObjectId | Required; foreign key → departments |
| course | ObjectId | Required; foreign key → courses |
| user | ObjectId | Foreign key → users; default null |
| studentId | String | Required, unique, uppercase |
| firstName | String | Required |
| lastName | String | Required |
| email | String | Required, unique, lowercase |
| phone | String | Required |
| gender | String | Required; enum: MALE, FEMALE, OTHER |
| dateOfBirth | Date | Required |
| admissionDate | Date | Required |
| semester | Number | Required, minimum 1 |
| guardianName | String | Required |
| guardianPhone | String | Required |
| address | String | Default "" |
| status | String | Enum: active, inactive, suspended; default active |
| createdAt, updatedAt | Date | Timestamps |

**Table 5.9: timetables**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| department | ObjectId | Required; foreign key → departments |
| course | ObjectId | Required; foreign key → courses |
| semester | Number | Required, minimum 1 |
| subject | ObjectId | Required; foreign key → subjects |
| faculty | ObjectId | Required; foreign key → faculties |
| day | String | Required; enum: MONDAY … SATURDAY |
| startTime | String | Required (HH:MM) |
| endTime | String | Required (HH:MM) |
| roomNumber | String | Required |
| status | String | Enum: ACTIVE, INACTIVE; default ACTIVE |
| createdAt, updatedAt | Date | Timestamps; index on (course, semester, day, startTime) |

**Table 5.10: attendances (attendance sessions)**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| department | ObjectId | Required; foreign key → departments |
| course | ObjectId | Required; foreign key → courses |
| subject | ObjectId | Required; foreign key → subjects |
| faculty | ObjectId | Required; foreign key → faculties |
| semester | Number | Required, minimum 1 |
| attendanceDate | Date | Required |
| remarks | String | Default "" |
| createdAt, updatedAt | Date | Timestamps; **unique index on (subject, faculty, attendanceDate)** |

**Table 5.11: attendancerecords**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| attendance | ObjectId | Required; foreign key → attendances |
| student | ObjectId | Required; foreign key → students |
| status | String | Required; enum: PRESENT, ABSENT, LATE |
| remarks | String | Default "" |
| createdAt, updatedAt | Date | Timestamps; **unique index on (attendance, student)** |

**Table 5.12: exams**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| department | ObjectId | Required; foreign key → departments |
| course | ObjectId | Required; foreign key → courses |
| subject | ObjectId | Required; foreign key → subjects |
| faculty | ObjectId | Required; foreign key → faculties |
| examName | String | Required |
| examType | String | Required; enum: INTERNAL, EXTERNAL, PRACTICAL |
| semester | Number | Required, minimum 1 |
| examDate | Date | Required |
| maxMarks | Number | Required, minimum 1 |
| description | String | Default "" |
| status | String | Enum: active, inactive, suspended; default active |
| createdAt, updatedAt | Date | Timestamps |

**Table 5.13: examresults**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| exam | ObjectId | Required; foreign key → exams |
| student | ObjectId | Required; foreign key → students |
| marksObtained | Number | Required, minimum 0, maximum = exam's maxMarks (application check) |
| grade | String | Default "" |
| remarks | String | Default "" |
| createdAt, updatedAt | Date | Timestamps; **unique index on (exam, student)** |

**Table 5.14: feestructures**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| course | ObjectId | Required; foreign key → courses |
| semester | Number | Required, minimum 1 |
| academicYear | String | Required (e.g. 2026-27) |
| tuitionFee | Number | Required, minimum 0 |
| examFee | Number | Default 0, minimum 0 |
| libraryFee | Number | Default 0, minimum 0 |
| otherFee | Number | Default 0, minimum 0 |
| totalAmount | Number | Required, minimum 0 |
| status | String | Enum: active, inactive, suspended; default active |
| createdAt, updatedAt | Date | Timestamps; unique per (course, semester, academicYear) (application check) |

**Table 5.15: studentfees**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| student | ObjectId | Required; foreign key → students |
| feeStructure | ObjectId | Required; foreign key → feestructures |
| totalAmount | Number | Required, minimum 0 |
| paidAmount | Number | Default 0, minimum 0; sum of SUCCESS payments |
| pendingAmount | Number | Required, minimum 0 |
| status | String | Enum: PENDING, PARTIAL, PAID; default PENDING |
| payments | Array of Payment | Embedded documents (Table 5.16) |
| remarks | String | Default "" |
| createdAt, updatedAt | Date | Timestamps; **unique index on (student, feeStructure)** |

**Table 5.16: payments (embedded in studentfees)**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key (sub-document) |
| amount | Number | Required, minimum 0 |
| paymentDate | Date | Default current date |
| paymentMode | String | Enum: CASH, ONLINE, UPI, CARD, BANK_TRANSFER; default CASH |
| transactionId | String | UPI UTR or bank reference; default "" |
| remarks | String | Default "" |
| status | String | Enum: INITIATED, PENDING_VERIFICATION, SUCCESS, REJECTED, CANCELLED; default SUCCESS |
| reference | String | System-generated payment reference; default "" |
| requestedBy | ObjectId | Foreign key → users (student who initiated); default null |
| verifiedBy | ObjectId | Foreign key → users (admin who verified); default null |
| verifiedAt | Date | Default null |

**Table 5.17: announcements**

| Column Name | Data Type | Constraints |
|---|---|---|
| _id | ObjectId | Primary key |
| title | String | Required, maximum 150 characters |
| content | String | Required, maximum 5000 characters |
| announcementDate | Date | Default current date; indexed (descending) |
| createdBy | ObjectId | Required; foreign key → users |
| faculty | ObjectId | Foreign key → faculties (set when the author is faculty); default null |
| createdAt, updatedAt | Date | Timestamps |

## 5.5 User Interface Design

### 5.5.1 Design Principles

- **One visual language.** All screens share one design system defined in `index.css`: a soft pink "glass" style with translucent cards, rounded corners, pill-shaped buttons and consistent colour tokens for success, warning, danger and information.
- **Role-driven navigation.** The sidebar is generated from a single configuration (`navConfig.js`) filtered by the user's role, so users never see links they are not allowed to use.
- **Feedback.** Every create, update, delete and payment action shows a toast notification; validation errors are shown beside the relevant field.
- **Accessible charts.** Charts use colours validated for colour-blind safety, always have text labels or a legend, and offer a table view.
- **Responsive layout.** On narrow screens the sidebar slides in from a menu button and grids collapse to one column.

### 5.5.2 Screen Layouts

The public pages use a top navigation bar, while the logged-in area uses a sidebar layout. Figures 5.9 and 5.10 show the two layouts.

```text
+----------------------------------------------------------------------+
|  [S] SCMS                                    Home   About   [Login]  |
+----------------------------------------------------------------------+
|                                                                      |
|  +------------------------------------+   +--------+  +--------+     |
|  |  CAMPUS PORTAL                     |   | Depts  |  | Courses|     |
|  |  Smart College Management System   |   +--------+  +--------+     |
|  |  Short description of the portal   |   +--------+  +--------+     |
|  |  [Login]  [About us]               |   | Faculty|  |Students|     |
|  +------------------------------------+   +--------+  +--------+     |
|                                                                      |
|  What you can do here: [feature card] [feature card] [feature card]  |
|  Our departments:  (chip) (chip) (chip)                              |
|                                                          (chat) o    |
+----------------------------------------------------------------------+
```

**Figure 5.9: Layout of the Public Pages**

```text
+--------------------+-------------------------------------------------+
| [S] SCMS           |  Page title / welcome            [User • Role]  |
|                    +-------------------------------------------------+
| OVERVIEW           |  Page heading                 [Primary action]  |
|  Dashboard         |  Short description                              |
|  Announcements     |                                                 |
| <ROLE SECTION>     |  [Stat card] [Stat card] [Stat card]            |
|  Module link       |                                                 |
|  Module link       |  +-------------------------------------------+  |
|  ...               |  |  Table / charts / cards                    |  |
|                    |  +-------------------------------------------+  |
|--------------------|  Pagination                                     |
|  College website   |                                                 |
|  [Sign out]        |                                       (chat) o  |
+--------------------+-------------------------------------------------+
```

**Figure 5.10: Layout of the Logged-in (Dashboard) Area**

### 5.5.3 Navigation by Role

**Table 5.18: Sidebar Navigation by Role**

| Section | Admin | Faculty | Student |
|---|---|---|---|
| Overview | Dashboard, Announcements | Dashboard, Announcements | Dashboard, Announcements |
| Academics | Departments, Courses, Subjects, Timetables | My Timetable | – |
| People | Faculty, Students | – | – |
| Records | Attendance, Exams, Exam Results | Attendance, Exams, Exam Results | – |
| Finance | Fee Structures, Student Fees | – | – |
| My Records | – | – | My Timetable, My Attendance, My Results, My Report, Fees & Payments |
| Footer | College website, Sign out | College website, Sign out | College website, Sign out |

### 5.5.4 List of Screens

**Table 5.19: Screens of the Application**

| Route | Screen | Access |
|---|---|---|
| `/` | Home (public) | Everyone |
| `/about` | About (public) | Everyone |
| `/login`, `/register`, `/forgot-password` | Authentication screens | Everyone |
| `/dashboard` | Role dashboard | Logged-in users |
| `/profile` | Profile and change password | Logged-in users |
| `/announcements` | Announcements | Logged-in users |
| `/departments`, `/courses`, `/subjects` | Academic structure | Admin |
| `/faculty`, `/students` | People management | Admin |
| `/timetables` | Timetable management | Admin |
| `/fee-structures`, `/student-fees` | Fee management and payment verification | Admin |
| `/attendance` | Attendance sessions | Admin, Faculty |
| `/exams` | Exams (read-only for faculty) | Admin, Faculty |
| `/exam-results` | Exam results | Admin, Faculty |
| `/my-timetable` | Own timetable | Faculty, Student |
| `/my-attendance` | Attendance and analytics | Student |
| `/my-results` | Results and result download | Student |
| `/my-report` | Academic report and PDF download | Student |
| `/my-fees` | Fees and payments | Student |

Screenshots of each screen, with explanations, are presented in Section 7.5.

<div style="page-break-after: always;"></div>

# CHAPTER 6 — TOOLS & TECHNOLOGIES

## 6.1 Front-End Technologies

**React (19.2).** React is an open-source JavaScript library for building user interfaces from reusable components. Each screen of SCMS is a React component (for example, `MyAttendance`, `AnnouncementsPage`), and common elements such as data tables, modals, stat cards and form fields are shared components. React hooks (`useState`, `useEffect`, `useMemo`, custom hooks such as `usePaginatedResource`) manage state and data loading.

**React Router DOM (7.18).** Provides client-side routing for the single-page application. Routes are grouped into the public layout and the protected dashboard layout, and a `ProtectedRoute` component restricts routes by login state and role.

**Axios (1.18).** A promise-based HTTP client used for all API calls. A shared Axios instance attaches the JWT to every request and converts error responses into a uniform format.

**Vite (8.1).** A modern build tool and development server that provides fast hot-module reloading during development and an optimised production build.

**CSS3.** A single hand-written stylesheet defines the design tokens (colours, radii, shadows), layout classes, responsive breakpoints and chart styles. No external UI framework is used. Charts are drawn with HTML and CSS rather than a charting library.

## 6.2 Back-End Technologies

**Node.js (24).** A JavaScript runtime built on the V8 engine, used to run the server. The project uses ECMAScript modules (`"type": "module"`).

**Express (5.2).** A minimal web framework for Node.js used to define the REST API routes, middleware chain and error handling.

**Mongoose (9.8).** An object–document mapper for MongoDB. It defines schemas with types, required fields, enumerations, defaults, references and indexes, and provides query, population and validation features.

**jsonwebtoken (9.0).** Creates and verifies JSON Web Tokens. After login the server issues a signed token containing the user ID and role; every protected request is verified with the secret key configured in the environment.

**bcryptjs (3.0).** Hashes passwords with the bcrypt algorithm (cost factor 10) before storage and compares passwords during login.

**express-validator (7.3).** Declarative validation of request bodies (required fields, lengths, e-mail format, phone numbers, enumerations, numeric ranges).

**PDFKit (0.17).** Generates the student academic report as a PDF document on the server and streams it to the browser.

**cors, cookie-parser, morgan, dotenv.** `cors` allows the front end to call the API from its origin and exposes the `Content-Disposition` header for PDF downloads; `cookie-parser` reads an optional token cookie; `morgan` logs HTTP requests during development; `dotenv` loads configuration from the `.env` file.

## 6.3 Database

**MongoDB (Community Server 8).** A document-oriented NoSQL database. Data is stored as JSON-like documents in collections. MongoDB was chosen because its flexible documents map naturally to JavaScript objects, it supports references and embedded documents (used for fee payments), and it provides unique compound indexes, which the system uses to prevent duplicate attendance sessions, attendance records, exam results and fee assignments.

## 6.4 Development and Testing Tools

- **Visual Studio Code** — source code editor.
- **nodemon (3.1)** — restarts the server automatically when source files change.
- **ESLint (10.7)** with the React Hooks plugin — static analysis of front-end code.
- **npm** — package management and project scripts (`npm run dev`, `npm run build`, `npm run seed`).
- **Playwright (playwright-core)** with a Chromium browser — browser automation used during system testing to exercise the user interface for each role.
- **Web browser developer tools** — inspection of network requests and console output.

## 6.5 Summary of Tools, Versions and Licences

**Table 6.1: Third-Party Software Used, with Versions and Licences**

| Tool / Library | Version | Licence | Purpose |
|---|---|---|---|
| Node.js | 24.x | MIT | Server runtime |
| MongoDB Community Server | 8.x | SSPL | Database |
| Express | 5.2.1 | MIT | Web framework |
| Mongoose | 9.8.0 | MIT | MongoDB object modelling |
| jsonwebtoken | 9.0.3 | MIT | JWT creation and verification |
| bcryptjs | 3.0.3 | BSD-3-Clause | Password hashing |
| express-validator | 7.3.2 | MIT | Request validation |
| PDFKit | 0.17.2 | MIT | PDF report generation |
| cors | 2.8.6 | MIT | Cross-origin resource sharing |
| cookie-parser | 1.4.7 | MIT | Cookie parsing |
| morgan | 1.12.1 | MIT | HTTP request logging |
| dotenv | 17.4.2 | BSD-2-Clause | Environment configuration |
| nodemon | 3.1.14 | MIT | Development auto-restart |
| React / React DOM | 19.2.8 | MIT | User interface |
| React Router DOM | 7.18.1 | MIT | Client-side routing |
| Axios | 1.18.1 | MIT | HTTP client |
| Vite | 8.1.5 | MIT | Build tool and dev server |
| @vitejs/plugin-react | 6.0.4 | MIT | React support for Vite |
| ESLint | 10.7.0 | MIT | Code linting |

<div style="page-break-after: always;"></div>

# CHAPTER 7 — IMPLEMENTATION

This chapter explains how the design in Chapter 5 was implemented: the organisation of the source code, configuration, the back-end and front-end implementation, and the implementation of each module with relevant code excerpts and screenshots. Only short, relevant excerpts of the source code are included.

## 7.1 Project Structure

The project is divided into two independent applications — `backend` (REST API) and `frontend` (React SPA).

```text
scms/
├── backend/
│   ├── package.json
│   └── src/
│       ├── server.js              # Starts HTTP server, connects to MongoDB
│       ├── app.js                 # Express app: middleware, routes, error handler
│       ├── config/                # db, jwt, college & UPI settings
│       ├── constants/             # roles, statuses, attendance & payment statuses
│       ├── middleware/            # auth, optionalAuth, roles, validate, errorHandler
│       ├── models/                # 14 Mongoose models
│       ├── routes/                # One router per module (+ me, public)
│       ├── controllers/           # Request/response handling
│       ├── services/              # Business logic per module
│       │   ├── attendance/        # create, query, update, delete, access scope
│       │   ├── exam/ exam-result/ # CRUD + faculty exam scope
│       │   ├── student-fee/       # totals, admin payments, student payment flow
│       │   ├── student-portal/    # attendance analytics, results, fees, PDF report
│       │   ├── announcement.service.js
│       │   └── chatbot.service.js
│       ├── helpers/               # currentProfile (login → student/faculty record)
│       ├── validators/            # express-validator rule sets
│       ├── utils/                 # ApiError, pagination, search, ObjectId check
│       └── seed/seed.js           # Sample data loader
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx, App.jsx      # Entry point and route table
        ├── api/                   # Axios client, resource and module APIs
        ├── context/               # AuthContext, ToastContext
        ├── hooks/                 # usePaginatedResource, useOptions, useMyRecord …
        ├── components/
        │   ├── layout/            # PublicLayout, DashboardLayout, Sidebar, Topbar
        │   ├── ui/                # DataTable, CrudPage, Modal, FormField, Icons …
        │   ├── charts/            # Attendance charts
        │   ├── chat/              # Chatbot widget
        │   └── report/            # Download report button
        ├── pages/                 # One folder per screen group
        ├── utils/                 # format, attendance standing, download
        └── index.css              # Design system and responsive styles
```

**Figure 7.1: Source Code Organisation of SCMS**

The back end contains 142 source files and the front end 69 source files, with about 20,000 lines of JavaScript and JSX in total, plus the stylesheet.

## 7.2 Environment Configuration

Configuration is read from a `.env` file in the `backend` folder, so secrets and institution-specific values are not written into the source code.

**Table 7.1: Environment Variables**

| Variable | Used By | Purpose |
|---|---|---|
| `PORT` | Back end | Port on which the API listens (default 5000) |
| `MONGO_URI` | Back end, seed script | MongoDB connection string |
| `JWT_SECRET` | Back end | Secret key used to sign and verify tokens (required) |
| `JWT_EXPIRES_IN` | Back end | Token lifetime (default 7d) |
| `COLLEGE_NAME`, `COLLEGE_SHORT_NAME`, `COLLEGE_TAGLINE`, `COLLEGE_ABOUT` | Back end | Institution details for public pages, chatbot and PDF report |
| `COLLEGE_EMAIL`, `COLLEGE_PHONE`, `COLLEGE_ADDRESS`, `COLLEGE_OFFICE_HOURS` | Back end | Contact details; empty values are hidden |
| `UPI_VPA`, `UPI_PAYEE_NAME` | Back end | College UPI ID and payee name; UPI is offered only when `UPI_VPA` is set |
| `VITE_API_BASE_URL` | Front end | Base URL of the API (default `http://localhost:5001/api/v1`) |

The application is started with `npm run dev` in each folder. Sample data is loaded with `npm run seed` (Section 7.7).

## 7.3 Back-End Implementation

### 7.3.1 Application Setup

`app.js` creates the Express application, registers the middleware and mounts all routers under `/api/v1`. Unknown routes return 404, and all errors pass through a central error handler.

```javascript
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  // Lets the frontend read the report PDF's file name
  exposedHeaders: ["Content-Disposition"],
}));
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

app.use("/api/v1", routes);
app.use(notFound);
app.use(errorHandler);
```

### 7.3.2 Routing

Each module has its own router file, and `routes/index.js` mounts them:

**Table 7.2: Summary of REST API Endpoints**

| Base Path | Main Endpoints | Access |
|---|---|---|
| `/auth` | `POST /register`, `POST /login`, `POST /logout`, `GET /profile`, `PUT /change-password`, `POST /forgot-password` | Public / logged-in |
| `/public` | `GET /info`, `GET /chatbot`, `POST /chatbot` | Public (optional login) |
| `/departments`, `/courses`, `/subjects`, `/faculties` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` | Read: logged-in; write: admin |
| `/students` | Same CRUD set | Read: admin, faculty; write: admin |
| `/timetables`, `/fee-structures` | Same CRUD set | Read: logged-in; write: admin |
| `/attendance` | Same CRUD set | Admin (all), faculty (own sessions) |
| `/exams` | Same CRUD set | Read: admin, faculty (own subjects); write: admin |
| `/exam-results` | Same CRUD set | Admin (all), faculty (own subjects) |
| `/student-fees` | CRUD set, `PATCH /:id/payments/:paymentId` (verify) | Admin |
| `/announcements` | `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` | Read: logged-in; write: faculty, admin (ownership checked) |
| `/me` | `GET /profile`, `GET /attendance`, `GET /results`, `GET /fees`, `GET /report`, `GET /report/pdf`, `POST /fees/:feeId/payments`, `POST …/confirm`, `POST …/cancel` | Student (profile also faculty) |

### 7.3.3 Authentication Middleware

Passwords are hashed in a Mongoose `pre("save")` hook, and a JWT carrying the user's ID and role is issued at login:

```javascript
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.generateAccessToken = function () {
  return jwt.sign({ id: this._id, role: this.role },
    jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
};
```

The `auth` middleware reads the token from the `Authorization: Bearer` header (or a cookie), verifies it and attaches the decoded user to the request. The `roles` middleware then checks whether the user's role is allowed for the route:

```javascript
const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return next(new ApiError(401, "Unauthorized"));
  if (!roles.includes(req.user.role)) {
    return next(new ApiError(403,
      "You do not have permission to access this resource."));
  }
  next();
};
```

A route declares its access rule directly, for example:

```javascript
router.post("/", auth, roles(ROLES.FACULTY, ROLES.ADMIN),
  announcementValidator, validate, announcementController.create);
```

### 7.3.4 Linking Login Accounts to Student and Faculty Records

Students and faculty are stored in their own collections, separate from login accounts. The helper `currentProfile.js` finds the record that belongs to the logged-in user, either through the `user` reference or a matching e-mail address. Every "own data" query in the system starts from this helper, never from an ID sent by the browser.

```javascript
const findProfile = async (model, authUser) => {
  const user = await User.findById(authUser.id).select("email").lean();
  return model.findOne({
    $or: [
      { user: authUser.id },
      ...(user?.email ? [{ email: user.email.toLowerCase() }] : []),
    ],
  });
};
```

### 7.3.5 Validation and Error Handling

Input is validated in two layers: `express-validator` rule sets check the shape of the request, and service functions check business rules (relationships, duplicates, clashes, amounts). Services report problems by throwing an `ApiError` with an HTTP status code, which the central error handler converts into a JSON response such as `{ "success": false, "message": "Room is already occupied." }`. List endpoints use a shared pagination helper (default 10 items per page) and a case-insensitive search helper.

## 7.4 Front-End Implementation

### 7.4.1 Routing and Layouts

`App.jsx` defines two layouts. Public routes use `PublicLayout` (top navigation, footer and chatbot). Protected routes use `DashboardLayout` (sidebar, top bar and chatbot) and are wrapped in `ProtectedRoute`, which redirects anonymous users to the login page and users with the wrong role to their dashboard:

```jsx
function ProtectedRoute({ roles }) {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();
  if (loading) return <div className="full-page-loader"><Spinner /></div>;
  if (!isAuthenticated)
    return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles && roles.length > 0 && !roles.includes(user.role))
    return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
```

### 7.4.2 API Client

A single Axios instance attaches the stored token to every request and normalises errors so that every screen can show the server's message:

```javascript
client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### 7.4.3 Reusable Components and Hooks

- `CrudPage` renders a complete list–create–edit–delete screen from a list of field definitions and table columns. It is used for departments, courses, subjects, faculty, students, timetables, exams, exam results and fee structures. Field definitions can depend on the current form values, which allows dependent drop-downs (for example, students filtered by the selected exam's course).
- `DataTable`, `Modal`, `ConfirmDialog`, `FormField`, `StatCard`, `Badge`, `EmptyState` and `Pagination` provide consistent building blocks.
- `usePaginatedResource` loads a page of records with filters, and `useOptions` loads drop-down options.
- `AuthContext` keeps the logged-in user, and `ToastContext` shows notifications.

## 7.5 Module-wise Implementation

### 7.5.1 Public Website

The Home and About pages call `GET /api/v1/public/info`, which returns the institution details configured in the environment, the list of departments and aggregate counts. No login is required, and no personal data is returned.

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.2: Public Home Page**

*The Home page introduces the portal, shows the number of departments, courses, faculty and students taken from the database, lists the main features and departments, and provides Login and About buttons. The help chatbot button appears at the bottom-right corner.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.3: About Page**

*The About page describes the institution, shows the configured contact details, explains which users the portal serves and lists each department with its description.*

### 7.5.2 Authentication

The Login page sends the e-mail and password to `POST /auth/login`. On success the token is saved in the browser and the user is sent to `/dashboard` (or to the protected page they originally requested). A logged-in user who opens `/login` is redirected to the dashboard.

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.4: Login Page**

*The login form accepts the registered e-mail address and password. Invalid credentials display an error message above the form. Links lead to the registration and forgot-password screens.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.5: Registration Page**

*New users enter their name, e-mail, password and role. After registering they are taken to the login page.*

### 7.5.3 Dashboards

The dashboard component chooses a layout by role. The student dashboard requests attendance, results and fees in parallel and shows a clear message if no student record is linked to the account.

```javascript
Promise.allSettled([meApi.attendance(), meApi.results(), meApi.fees()])
  .then(([attendance, results, fees]) => {
    if (attendance.status === "rejected" && attendance.reason?.status === 404) {
      setStats({ missingProfile: true });
      return;
    }
    // … build attendance %, overall result % and pending fees
  });
```

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.6: Admin Dashboard**

*The admin dashboard shows totals of departments, courses, subjects, faculty and students, and quick-action cards for attendance, exams, results, fees, timetables and announcements.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.7: Faculty Dashboard**

*The faculty dashboard provides shortcuts to announcements, timetable, attendance, exams and exam results, and lists the three latest announcements.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.8: Student Dashboard**

*The student dashboard shows the student's attendance percentage, overall result and pending fees, shortcuts to every student module, the latest announcements and a Download Report button.*

### 7.5.4 Academic Structure, Faculty and Student Management

These screens are built with the shared `CrudPage` component and the generic CRUD service on the server. The services add duplicate checks; for example, the course service rejects a duplicate course code or name:

```javascript
await checkDuplicate({
  model: Course, field: "courseCode",
  value: courseData.courseCode,
  message: "Course code already exists.",
});
```

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.9: Department Management Screen**

*The admin lists, searches, adds, edits and deletes departments. Each department has a code, name, contact details and status.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.10: Course Management Screen**

*Courses are created under a department with a duration and number of semesters.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.11: Subject Management Screen**

*Subjects are created under a course for a particular semester, with credits.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.12: Faculty Management Screen**

*The admin maintains faculty records, including department, employee ID, qualification and contact details.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.13: Student Management Screen**

*The admin maintains student records, including department, course, semester and guardian details.*

### 7.5.5 Timetable

Before a timetable entry is saved, the validation service checks the relationships between department, course, subject and faculty, and rejects three kinds of clash: the same faculty member in two places at once, two classes in one room, and two classes for the same course and semester at the same time. Faculty and students see their own timetable grouped by day.

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.14: Timetable Management Screen (Admin)**

*The admin creates weekly slots with day, start and end time, subject, faculty and room. Clashes are rejected with a descriptive message.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.15: My Timetable Screen**

*Faculty and students see their weekly classes arranged by day, with time, subject and room.*

### 7.5.6 Attendance

The attendance form loads the students of the selected department, course and semester and lets the faculty member mark each one Present, Absent or Late. The session and its records are saved together. For faculty users the server resolves their faculty record from the token and uses it both to set the session's faculty and to filter every query:

```javascript
const resolveFacultyScope = async (authUser) => {
  if (authUser?.role === ROLES.ADMIN) return null;      // admin: no limit
  if (authUser?.role !== ROLES.FACULTY) {
    throw new ApiError(403,
      "You do not have permission to access this resource.");
  }
  const faculty = await requireFaculty(authUser);
  return String(faculty._id);
};

// in the controller
const facultyId = await resolveFacultyScope(req.user);
const attendance = await attendanceService.create(
  facultyId ? { ...req.body, faculty: facultyId } : req.body);
```

The list query then uses `{ faculty: facultyId }` as its filter, and viewing, editing or deleting another faculty member's session returns "Attendance not found."

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.16: Take Attendance Form**

*The faculty member selects department, course, subject, semester and date; the eligible students are listed with a status selector for each. For faculty users the Faculty field is fixed to their own name.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.17: Attendance Sessions List (Faculty)**

*Faculty see only the sessions they recorded, with the date, subject and number of students, and can edit or delete them.*

### 7.5.7 Attendance Analytics

`GET /me/attendance` reads all attendance records of the logged-in student, joins each record with its session and subject, and computes the summary, subject-wise and month-wise figures in a single pass. Late arrivals count as attended.

```javascript
const isAttended = (status) =>
  status === ATTENDANCE_STATUS.PRESENT || status === ATTENDANCE_STATUS.LATE;

valid.forEach((record) => {
  counts[record.status] += 1;
  const attended = isAttended(record.status) ? 1 : 0;
  // subject-wise totals
  subjectStats.total += 1;
  subjectStats.attended += attended;
  // month-wise totals (key "YYYY-MM")
  monthStats.total += 1;
  monthStats.attended += attended;
});

percentage: percent(counts.PRESENT + counts.LATE, valid.length)
```

On the front end, the headline percentage is shown with a meter and a standing label. "On track" means 75 % or above, "Needs attention" means 60–74 %, and "At risk" means below 60 %. The present/late/absent split is drawn as a stacked bar, subject-wise attendance as horizontal bars, and monthly attendance as columns. Each chart has a tooltip on hover or keyboard focus and a Table view. The colours of the present, late and absent marks were checked with a palette validation tool to make sure they can be told apart by users with colour-vision deficiency.

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.18: My Attendance — Analytics Charts**

*The student sees the overall attendance percentage with its standing, a present/late/absent bar with counts, subject-wise bars and a monthly column chart, all calculated from the recorded classes.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.19: My Attendance — Table View and Class Records**

*Each chart can be switched to a table. Below the charts, every class record is listed with date, subject, faculty and status.*

### 7.5.8 Examinations and Exam Results

Faculty are allowed to work with an exam if they are assigned to it or if they teach its subject according to the timetable. This rule is turned into a database filter:

```javascript
const resolveExamScope = async (authUser) => {
  if (authUser?.role === ROLES.ADMIN) return null;
  // … faculty only
  const faculty = await requireFaculty(authUser);
  const subjectIds = await Timetable.distinct("subject",
    { faculty: faculty._id });
  return { facultyId: faculty._id, subjectIds };
};

const examScopeFilter = (scope) => scope
  ? { $or: [{ faculty: scope.facultyId },
            { subject: { $in: scope.subjectIds } }] }
  : {};
```

When a result is added or edited, the exam's scope is checked first, before any other validation, so that no information about other faculty members' exams is revealed. The service then checks that the student belongs to the exam's course, that the marks are within the exam's maximum, and that the student does not already have a result for the exam:

```javascript
assertExamInScope(examExists, scope);

if (String(studentExists.course) !== String(examExists.course)) {
  throw new ApiError(400,
    "This student is not enrolled in the exam's course.");
}
if (marks > examExists.maxMarks) {
  throw new ApiError(400,
    `Marks cannot exceed maximum marks (${examExists.maxMarks}).`);
}
const duplicate = await ExamResult.exists({ exam, student,
  ...(ignoreResultId ? { _id: { $ne: ignoreResultId } } : {}) });
if (duplicate) throw new ApiError(409,
  "A result for this student already exists for this exam. Edit it instead.");
```

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.20: Exams Screen (Faculty, Read-only)**

*Faculty see only the exams of the subjects they teach, with type, subject, semester, date, maximum marks and status. Faculty cannot add, edit or delete exams.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.21: Exam Results Screen**

*The results list shows student, exam, subject, marks, grade and remarks, with edit and delete actions. Faculty see only results of their own subjects' exams.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.22: Add Exam Result Form**

*After an exam is selected, the Student list contains only students of that exam's course and the marks label shows the maximum marks.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.23: My Results Screen (Student)**

*The student sees each exam's subject, type, date, marks, percentage, grade and remarks, an overall summary, and a Download Result button.*

### 7.5.9 Fee Management

Paid and pending amounts are always recalculated from the payment list. Only payments with status *Success* count as paid; older payments that have no status are treated as successful.

```javascript
const isSettled = (payment) =>
  (payment.status || PAYMENT_STATUS.SUCCESS) === PAYMENT_STATUS.SUCCESS;

const computeFeeTotals = (totalAmount, payments = []) => {
  const paidAmount = payments.filter(isSettled)
    .reduce((sum, payment) => sum + payment.amount, 0);
  const pendingAmount = Math.max(totalAmount - paidAmount, 0);
  let status = "PENDING";
  if (paidAmount > 0 && paidAmount < totalAmount) status = "PARTIAL";
  if (paidAmount >= totalAmount) status = "PAID";
  return { paidAmount, pendingAmount, status };
};
```

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.24: Fee Structure Screen**

*The admin defines the tuition, exam, library and other fees for a course, semester and academic year.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.25: Student Fees Screen (Admin)**

*The admin assigns fee structures to students and records payments received at the office. Rows with payments awaiting verification show a "to verify" badge and a Verify button.*

### 7.5.10 Fee Payments by Cash and UPI

No online payment gateway is integrated. Instead, the system records each student payment as a request whose status changes as it moves through the workflow:

- **Cash:** the request is created with status *Pending verification*. It becomes *Success* only when the admin confirms that the cash was received.
- **UPI:** the request is created with status *Initiated*. After the student submits the UTR it becomes *Pending verification*, and the admin then approves it as *Success* or marks it *Rejected*.

For UPI, the server builds a standard UPI payment link containing the college's UPI ID, payee name, amount, currency and a unique reference. On a phone, the link opens the student's UPI application:

```javascript
const buildUpiIntent = ({ amount, reference, note }) => {
  const params = new URLSearchParams({
    pa: upiConfig.vpa, pn: upiConfig.payeeName,
    am: amount.toFixed(2), cu: "INR", tr: reference, tn: note,
  });
  return `upi://pay?${params.toString()}`;
};
```

A student cannot request more than the pending amount minus requests already waiting for verification. A UTR must be 8–30 letters or digits and must not have been used before. When the admin approves a payment, the verifying admin and the time are stored and the fee totals are recalculated.

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.26: Fees & Payments Screen (Student)**

*The student sees total, paid, pending and awaiting-verification amounts, a card for each fee with a progress bar, a Pay button and the payment history with the status of each payment.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.27: Make a Payment Dialog**

*The student chooses UPI or Cash and enters an amount up to the payable balance. The dialog explains that the payment counts only after verification.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.28: UPI Payment Details and UTR Entry**

*The dialog shows the payee, UPI ID, amount and reference, an "Open UPI app" button, and a field for the UPI transaction ID (UTR).*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.29: Cash Payment Request Confirmation**

*After a cash request, the student is shown the amount and reference to quote at the accounts office.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.30: Verify Payments Dialog (Admin)**

*The admin sees each payment awaiting verification with its mode, amount, reference and UTR, and approves or rejects it. Approved amounts are added to the paid total immediately.*

### 7.5.11 Student Report and PDF Download

`GET /me/report` returns the student's profile, results, attendance summary and fee summary. `GET /me/report/pdf` renders the same data into an A4 PDF with PDFKit and streams it to the browser as an attachment. The built-in PDF fonts do not include the rupee symbol, so amounts in the PDF are written as "Rs.".

```javascript
const downloadReport = asyncHandler(async (req, res) => {
  const student = await requireStudent(req.user);
  const report = await studentPortal.getReport(student);
  const fileName = `report-${student.studentId}-${
    new Date().toISOString().slice(0, 10)}.pdf`;
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
  renderStudentReport(report).pipe(res);
});
```

The PDF contains the institution header, student details, an examination results table with totals, attendance summary with a subject-wise table, a fee summary with a fee table, and a footer with page numbers on every page.

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.31: My Report Screen**

*The report screen shows overall result, attendance and pending fees, followed by student details, examination results with totals, subject-wise attendance and fees. The Download PDF button generates the PDF.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.32: Generated PDF Report**

*The downloaded PDF presents the same information in a printable A4 format generated from the student's stored records.*

### 7.5.12 Announcements

Each announcement stores its author. The service adds a `canManage` flag to every announcement it returns, so the interface shows edit and delete buttons only where they are allowed. The same rule is enforced again on update and delete:

```javascript
const canManage = (announcement, authUser) =>
  authUser.role === ROLES.ADMIN ||
  String(announcement.createdBy?._id || announcement.createdBy)
    === String(authUser.id);
```

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.33: Announcements Screen (Faculty)**

*Faculty can switch between all announcements and their own posts, create a new announcement, and edit or delete their own posts.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.34: New Announcement Form**

*The form accepts a title (up to 150 characters), a date and the content (up to 5000 characters).*

### 7.5.13 Help Chatbot

The chatbot is entirely rule-based. Each intent has a set of weighted keywords; the message is normalised (lower case, punctuation removed) and the intent with the highest score is selected:

```javascript
const detectIntent = (message) => {
  const text = normalize(message);
  let best = { id: "fallback", score: 0 };
  INTENTS.forEach((intent) => {
    const score = Object.entries(intent.keywords).reduce(
      (sum, [keyword, weight]) =>
        (text.includes(` ${keyword} `) ? sum + weight : sum), 0);
    if (score > best.score) best = { id: intent.id, score };
  });
  return best.id;
};
```

**Table 7.3: Chatbot Intents and Sample Questions**

| Intent | Sample Question | Answer Provided |
|---|---|---|
| attendance | How do I check my attendance? | Student: live percentage and link to My Attendance; Faculty/Admin: how to take attendance |
| fees | Where can I see my fees? | Student: pending, total and awaiting amounts with link to Fees |
| payment | How do I make a payment? | Steps for cash and UPI; admin: how to verify |
| report | How can I download my result? | Link to My Report and My Results; faculty: link to Exam Results |
| announcements | Where are announcements? | Title of the latest announcement and link |
| timetable | Where is my timetable? | Link to My Timetable (admin: Timetables) |
| contact | How can I contact the college? | Configured phone, e-mail, address and office hours |
| account | How do I log in? | Login steps or profile/password help |
| about | What is this portal? | Short description and link to About |
| greeting / thanks / fallback | Hello / Thanks / anything else | Greeting, acknowledgement or list of topics |

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.35: Help Chatbot for a Visitor**

*A visitor asks how to contact the college and receives the configured contact details. Suggested questions are shown as chips.*

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.36: Help Chatbot for a Student**

*For a logged-in student, the answer includes live figures — here the student's attendance percentage — and a button that opens the relevant page.*

### 7.5.14 Profile

<br><br><br><br><br><br><br><br><br><br><br><br>

**Figure 7.37: Profile and Change Password Screen**

*Every user can view their account details and change their password by entering the current and new password.*

## 7.6 Security Implementation

**Table 7.4: Security Measures Implemented**

| Threat / Requirement | Measure |
|---|---|
| Password disclosure | Passwords hashed with bcrypt (cost 10); the hash is never returned by the API |
| Unauthenticated access | `auth` middleware on every protected route; invalid or expired tokens receive 401 |
| Privilege misuse | `roles` middleware on every route that changes data or exposes sensitive lists |
| Access to other users' data | Own-data routes (`/me/*`) resolve the student from the token; faculty attendance, exams and results are filtered by the faculty's scope on the server |
| Information leakage | Out-of-scope records return "not found"; scope is checked before other validation messages |
| Invalid or malicious input | express-validator rules, ObjectId checks, enumerations, numeric ranges and maximum lengths |
| Duplicate or inconsistent data | Unique compound indexes and service-level duplicate checks |
| Payment fraud | Student payments never count until verified by an admin; UTRs cannot be reused; approvals cannot exceed the pending amount |
| Secrets in source code | JWT secret, database URI and UPI ID read from environment variables |

## 7.7 Sample Data Loader

A seed script (`backend/src/seed/seed.js`) loads realistic sample data for demonstration and testing. It refuses to run on a database that already contains users or departments unless it is started with `--reset`, which first deletes the existing application data. The script creates 3 departments, 3 courses, 10 subjects, 6 faculty members, 12 students and 1 admin (each with a login), 20 weekly timetable slots, about 160 attendance sessions covering the previous eight weeks, 20 examinations with 41 results, 3 fee structures, 12 student fee records covering every payment state, and 6 announcements. A fixed random seed makes the data the same on every run.

<div style="page-break-after: always;"></div>

# CHAPTER 8 — TESTING & RESULTS

## 8.1 Test Strategy

The system was tested at four levels:

- **Unit-level testing.** Individual validation rules and calculations were checked with known inputs. These included the fee-totals calculation, attendance percentage, marks limits, UTR format, duplicate detection and timetable clash rules. Each rule was triggered through its API endpoint against seeded data, and the response was compared with the expected value.
- **Integration testing.** Scripted HTTP requests exercised the complete path from route through middleware, controller and service to the database, for each role. This includes the access rules between roles.
- **System testing.** The complete application (React front end, API and database) was driven in a real browser using Playwright. Each script logged in as a visitor, faculty member, student and admin, performed the main tasks on the screens, checked the results shown, and captured screenshots at desktop and mobile widths. Browser console errors were recorded and treated as failures.
- **Acceptance testing.** The implemented features were checked against the objectives in Section 1.3 and the functional requirements in Table 4.3 (see Table 8.5).

## 8.2 Test Environment

**Table 8.1: Test Environment**

| Item | Details |
|---|---|
| Operating system | macOS (development machine) |
| Runtime | Node.js 24.14 |
| Database | MongoDB Community Server 8.2, separate test database |
| Test data | Loaded with the seed script and an additional test fixture |
| Browser | Chromium (headless) driven by Playwright; viewports 1366 × 900 and 390 × 844 |
| Accounts used | admin@scms.edu; faculty anita.sharma@scms.edu and rajesh.kumar@scms.edu; several student accounts |

## 8.3 Test Cases

**Table 8.2: Test Cases**

| Test ID | Feature | Description | Steps to Execute | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-01 | Public website | Home page without login | Open `/` without logging in | Home page with real counts and Login button | As expected | Pass |
| TC-02 | Public website | Mobile layout | Open `/` at 390 px width | No horizontal page scroll | As expected | Pass |
| TC-03 | Authentication | Valid login | Enter valid e-mail and password, submit | Redirect to `/dashboard` for the role | As expected | Pass |
| TC-04 | Authentication | Protected page without login | Open `/my-fees` while logged out | Redirect to `/login` | As expected | Pass |
| TC-05 | Authentication | API without token | Call `GET /announcements` with no token | 401 Unauthorized | As expected | Pass |
| TC-06 | Role access | Student opens admin page | Log in as student, open `/student-fees` | Redirect to student dashboard | As expected | Pass |
| TC-07 | Role access | Student lists all fees via API | `GET /student-fees` with student token | 403 Forbidden | As expected | Pass |
| TC-08 | Role access | Student lists all students | `GET /students` with student token | 403 Forbidden | As expected | Pass |
| TC-09 | Role access | Faculty edits timetable | `POST /timetables` with faculty token | 403 Forbidden | As expected | Pass |
| TC-10 | Attendance | Faculty sees own sessions only | Log in as faculty, open Attendance | Only sessions recorded by this faculty | 4 of 8 sessions shown (own) | Pass |
| TC-11 | Attendance | Admin sees all sessions | `GET /attendance` as admin | All sessions | All 8 shown | Pass |
| TC-12 | Attendance | Student blocked from sessions | `GET /attendance` as student | 403 Forbidden | As expected | Pass |
| TC-13 | Attendance analytics | Overall percentage | Student with 5 Present, 1 Late, 2 Absent opens My Attendance | 75 % shown, "On track" | 75 %, On track | Pass |
| TC-14 | Attendance analytics | Subject and month breakdown | Same student | 2 subjects and 2 months with correct % | CS301 50 %, CS302 100 %, both months 75 % | Pass |
| TC-15 | Attendance analytics | Chart tooltip and table view | Hover a bar; click Table | Tooltip above bar; table appears | As expected | Pass |
| TC-16 | Attendance analytics | Isolation between students | Second student opens My Attendance | Only own records (100 %) | As expected | Pass |
| TC-17 | Attendance analytics | Unlinked account | Student account with no student record | Clear "no matching profile" message (404) | As expected | Pass |
| TC-18 | Exams | Faculty sees own subjects' exams | Faculty opens Exams | Only exams of own subjects; no Add/Edit buttons | 4 exams, read-only | Pass |
| TC-19 | Exams | Faculty opens other exam | `GET /exams/:id` of another subject | 404 Not found | As expected | Pass |
| TC-20 | Exams | Faculty creates exam | `POST /exams` as faculty | 403 Forbidden | As expected | Pass |
| TC-21 | Exam results | Faculty adds result | Select own exam, eligible student, marks 88, save | Result created | As expected | Pass |
| TC-22 | Exam results | Student list filtered | Select an exam in the form | Only students of the exam's course listed | Only CSE students listed | Pass |
| TC-23 | Exam results | Duplicate result | Add a second result for the same student and exam | 409 with "already exists" message | As expected | Pass |
| TC-24 | Exam results | Marks above maximum | Enter 101 for a 100-mark exam | 400 with maximum marks message | As expected | Pass |
| TC-25 | Exam results | Student of other course | Add result for an ECE student to a CSE exam | 400 "not enrolled in the exam's course" | As expected | Pass |
| TC-26 | Exam results | Result for another faculty's exam | `POST /exam-results` for other subject's exam | 404 Not found | As expected | Pass |
| TC-27 | Exam results | Edit/delete other faculty's result | `PUT` / `DELETE` another faculty's result | 404 Not found | As expected | Pass |
| TC-28 | Exam results | Edit and delete own result | Edit marks to 90, then delete | Updated, then deleted | As expected | Pass |
| TC-29 | Results | Student result summary | Student opens My Results | 2 exams, overall 77 / 100 (77 %) | As expected | Pass |
| TC-30 | Fees | Legacy payment counted | Fee with an old payment without status | Payment shown as Paid, counted in paid amount | ₹10,000 counted | Pass |
| TC-31 | Payments | Cash request | Student requests ₹5,000 cash | Status Pending verification; paid amount unchanged | As expected | Pass |
| TC-32 | Payments | UPI initiation | Student starts ₹15,000 UPI payment | Status Initiated; `upi://pay` link with UPI ID and amount | As expected | Pass |
| TC-33 | Payments | Invalid payment mode | Request with mode CARD | 400 error | As expected | Pass |
| TC-34 | Payments | Amount above balance | Request more than pending minus open requests | 400 error | As expected | Pass |
| TC-35 | Payments | Invalid UTR | Submit UTR "12" | 400 error | As expected | Pass |
| TC-36 | Payments | Valid UTR | Submit 12-digit UTR | Status Pending verification | As expected | Pass |
| TC-37 | Payments | Other student's fee | Student pays another student's fee | 404 Not found | As expected | Pass |
| TC-38 | Payments | Self-approval | Student calls admin verify endpoint | 403 Forbidden | As expected | Pass |
| TC-39 | Payments | Admin approves | Admin approves UPI payment | Status Success; paid amount and fee status updated | Paid 30,000, Partial | Pass |
| TC-40 | Payments | Admin rejects | Admin rejects cash request | Status Rejected; paid amount unchanged | As expected | Pass |
| TC-41 | Payments | Student cancels | Student cancels an open request | Status Cancelled | As expected | Pass |
| TC-42 | Fees | Admin records payment | Admin records remaining amount | Fee status Paid | As expected | Pass |
| TC-43 | Report | Report data | `GET /me/report` as student | Profile, results, attendance, fees | As expected | Pass |
| TC-44 | Report | PDF download | Click Download PDF | File `report-<ID>-<date>.pdf` beginning with `%PDF` | As expected | Pass |
| TC-45 | Report | PDF by faculty | `GET /me/report/pdf` as faculty | 403 Forbidden | As expected | Pass |
| TC-46 | Announcements | Faculty posts | Create announcement as faculty | Published with faculty as author | As expected | Pass |
| TC-47 | Announcements | Validation | Submit empty title and content | 400 validation error | As expected | Pass |
| TC-48 | Announcements | Student cannot post | `POST /announcements` as student | 403; no New button on screen | As expected | Pass |
| TC-49 | Announcements | Other faculty edits/deletes | Second faculty edits or deletes the post | 403 Forbidden | As expected | Pass |
| TC-50 | Announcements | Admin moderation | Admin deletes a faculty post | Deleted | As expected | Pass |
| TC-51 | Chatbot | Visitor contact question | Ask "How can I contact the college?" without login | Configured contact details | As expected | Pass |
| TC-52 | Chatbot | Visitor personal question | Ask about attendance without login | Asked to log in, with Login link | As expected | Pass |
| TC-53 | Chatbot | Intent detection | Ask the six example questions as a student | Correct intent for each | All six correct | Pass |
| TC-54 | Chatbot | Live figures | Student asks "my attendance" and "fees due" | Reply contains 75 % and ₹40,000 | As expected | Pass |
| TC-55 | Chatbot | Link navigation | Click "My Fees" link in a reply | Opens Fees & Payments page | As expected | Pass |
| TC-56 | Seed script | Safety on existing data | Run `npm run seed` on a non-empty database | Refuses with message; no change | As expected | Pass |

## 8.4 Test Summary

**Table 8.3: Summary of Automated Test Runs**

| Test Suite | Level | Checks | Passed | Failed |
|---|---|:---:|:---:|:---:|
| Core API suite (authentication, roles, announcements, attendance, analytics, results, fees, payments, report, chatbot) | Integration | 60 | 60 | 0 |
| Faculty exam and result scope suite | Integration | 25 | 25 | 0 |
| Browser walkthrough — visitor, faculty, student, admin | System | 23 | 23 | 0 |
| Browser walkthrough — faculty exams and results | System | 15 | 15 | 0 |
| **Total** | | **123** | **123** | **0** |

Several defects were found during testing and corrected before the final runs. They are listed in Table 8.4.

**Table 8.4: Defects Found and Fixed During Testing**

| Sl. No. | Defect | Cause | Fix |
|:---:|---|---|---|
| 1 | All faculty saw every faculty member's attendance sessions | The list query had no filter for the logged-in faculty | Added faculty scope to all attendance operations |
| 2 | Several API groups (exams, results, fees, timetables) accepted requests without login | Routes had no authentication middleware | Added `auth` and `roles` middleware |
| 3 | Front end could not distinguish "not found" from other errors | Error normaliser did not copy the HTTP status | Status now included in normalised errors |
| 4 | Downloaded PDF had a generic file name | Browser could not read the `Content-Disposition` header across origins | Header exposed through CORS configuration |
| 5 | Chart tooltip appeared far from the hovered bar | The card's blur effect changed the positioning context of the tooltip | Tooltip rendered at document level |
| 6 | Dashboard shortcut icons were invisible | CSS rule targeted a nested element instead of the combined class | Added a rule for the combined class |
| 7 | Duplicate exam result caused a server error (500) | Database unique index error was not handled | Duplicate check returns 409 with a clear message |
| 8 | Faculty received "duplicate" or "wrong course" messages for other faculty members' exams | Scope was checked after other validation | Scope is checked immediately after loading the exam |

## 8.5 Results

All the objectives stated in Section 1.3 were met, as summarised in Table 8.5.

**Table 8.5: Objectives and Results**

| Objective | Result | Evidence |
|---|---|---|
| 1. Public website | Achieved | Figures 7.2, 7.3; TC-01, TC-02 |
| 2. Secure role-based authentication | Achieved | Figure 7.4; TC-03 – TC-09 |
| 3. Admin management of academic and financial data | Achieved | Figures 7.9 – 7.14, 7.24, 7.25 |
| 4. Faculty attendance limited to own sessions | Achieved | Figures 7.16, 7.17; TC-10 – TC-12 |
| 5. Faculty exams and results limited to own subjects | Achieved | Figures 7.20 – 7.22; TC-18 – TC-28 |
| 6. Student attendance analytics | Achieved | Figures 7.18, 7.19; TC-13 – TC-17 |
| 7. Results and PDF report | Achieved | Figures 7.23, 7.31, 7.32; TC-29, TC-43 – TC-45 |
| 8. Cash and UPI payments with verification | Achieved | Figures 7.26 – 7.30; TC-30 – TC-42 |
| 9. Announcements | Achieved | Figures 7.33, 7.34; TC-46 – TC-50 |
| 10. Rule-based help chatbot | Achieved | Figures 7.35, 7.36; TC-51 – TC-55 |

**Observed outcomes with the sample data:**

- Attendance analytics showed a realistic spread across the twelve sample students, from about 98 % ("On track") to 50 % ("At risk"), with percentages matching the class records.
- Each faculty member saw only their own sessions (for example, 32 of 160 sessions for one faculty member) and only the exams and results of the subjects they teach.
- Fee records covered every state — paid, partial, unpaid, cash and UPI payments awaiting verification, and a UPI payment awaiting its UTR. After admin approval, totals and status updated immediately.
- The PDF report was generated on one A4 page for a typical student and matched the on-screen report.
- The seed script loaded the complete sample data set in under two seconds.

**Known limitations of the current version:**

- The public registration form lets the user choose any role, including admin. In a production deployment, staff accounts should be created only by the administration.
- "Forgot password" does not yet send a reset e-mail.
- UPI payments are verified manually by the accounts office because no payment gateway is integrated.

<div style="page-break-after: always;"></div>

# CHAPTER 9 — FUTURE ENHANCEMENT

The following enhancements are realistic extensions of the current system. None of them is implemented in the present version.

1. **Payment gateway integration.** Integrate a gateway such as Razorpay, Cashfree or PhonePe PG so that UPI and card payments are confirmed automatically through signed webhooks instead of manual UTR verification. The payment workflow already isolates the point where a gateway order would be created.
2. **Dynamic UPI QR code.** Display a QR code for the UPI payment link so that students using a desktop browser can scan it with their phone.
3. **Password reset by e-mail.** Generate time-limited reset tokens and send reset links by e-mail. A mail configuration is already present in the project but is not yet used.
4. **Restricted registration.** Allow only the student role in public registration, and let the admin create faculty and admin accounts or approve registrations.
5. **Automatic account linking.** Create the login account automatically when the admin adds a student or faculty record, and send the credentials by e-mail.
6. **Notifications.** E-mail, SMS or push notifications for new announcements, low attendance, newly published results and payment approval.
7. **Targeted announcements.** Allow announcements to be addressed to a department, course or semester instead of all users, and support attachments.
8. **Analytics for faculty and admin.** Class-wise and subject-wise attendance analytics for faculty, and institution-wide dashboards (attendance trends, result distributions, fee collection) for the admin.
9. **Low-attendance alerts.** Automatically list students below the attendance target and notify them and their guardians.
10. **Automatic grading.** Compute grades from marks using a configurable grading scheme, and calculate SGPA/CGPA from subject credits.
11. **Semester promotion and transcripts.** Promote students to the next semester in bulk and generate cumulative transcripts across semesters.
12. **Bulk import and export.** Import students, faculty and timetables from spreadsheets, and export attendance, results and fee reports to Excel or CSV.
13. **Fee receipts.** Generate a PDF receipt for each approved payment.
14. **Audit log.** Record who created, changed or deleted important records, beyond the payment verification details already stored.
15. **Automated test suite in the repository.** Add the API and browser tests to the project with continuous integration so they run on every change.
16. **Deployment hardening.** Containerised deployment, HTTPS, configurable CORS origins, rate limiting on login, and database backups.
17. **Mobile application.** A dedicated Android/iOS application using the same REST API.
18. **Multilingual chatbot.** Extend the rule-based chatbot with keyword lists in regional languages.

<div style="page-break-after: always;"></div>

# CHAPTER 10 — CONCLUSION

The project set out to replace the manual registers, spreadsheets and notice boards used for routine college administration with a single, secure, web-based system. The **Smart College Management System (SCMS)** achieves this goal.

SCMS brings the academic structure, people, timetables, attendance, examinations, results, fees, payments and announcements of the institution into one MongoDB database. It serves them through a REST API built with Node.js and Express and a responsive React interface. Visitors can learn about the institution on the public website. The administration office manages all master data, timetables, exams, fees and payment verification. Faculty record attendance and manage marks only for their own classes and subjects, and publish announcements. Students can see their attendance as clear charts, view their results and fees, pay by cash or UPI, download an academic report as a PDF, and get quick answers from a rule-based help chatbot.

Particular care was taken to enforce access rules on the server rather than only in the interface. Every request is authenticated with a JSON Web Token. Role checks protect every route that changes data, and ownership scopes ensure that faculty and students see only their own records. Validation rules and unique indexes keep the data consistent. The payment workflow ensures that no payment is counted until it has been verified.

The system was tested with realistic sample data using 56 documented test cases and 123 automated integration and browser checks covering all major modules and access rules, and all of them passed after the defects found during testing were corrected. All ten objectives defined in Chapter 1 were met.

The project shows that a low-cost system built entirely on open-source technologies can significantly reduce manual effort for faculty and administrative staff, improve the accuracy of academic records, and give students timely access to their own information. The enhancements listed in Chapter 9 — in particular payment gateway integration, password reset, notifications and wider analytics — would make the system ready for full-scale use across an institution.

<div style="page-break-after: always;"></div>

# BIBLIOGRAPHY / REFERENCES

[1] Meta Platforms, Inc., "React Documentation," react.dev. [Online]. Available: https://react.dev/

[2] Remix Software, Inc., "React Router Documentation," reactrouter.com. [Online]. Available: https://reactrouter.com/

[3] Vite Contributors, "Vite Documentation," vite.dev. [Online]. Available: https://vite.dev/guide/

[4] Axios Contributors, "Axios Documentation," axios-http.com. [Online]. Available: https://axios-http.com/docs/intro

[5] OpenJS Foundation, "Node.js Documentation," nodejs.org. [Online]. Available: https://nodejs.org/docs/latest/api/

[6] OpenJS Foundation, "Express 5.x API Reference," expressjs.com. [Online]. Available: https://expressjs.com/en/5x/api.html

[7] MongoDB, Inc., "MongoDB Manual," mongodb.com. [Online]. Available: https://www.mongodb.com/docs/manual/

[8] Mongoose Contributors, "Mongoose Documentation," mongoosejs.com. [Online]. Available: https://mongoosejs.com/docs/

[9] M. Jones, J. Bradley and N. Sakimura, "JSON Web Token (JWT)," RFC 7519, Internet Engineering Task Force, May 2015. [Online]. Available: https://www.rfc-editor.org/rfc/rfc7519

[10] Auth0, "jsonwebtoken — README," npmjs.com. [Online]. Available: https://www.npmjs.com/package/jsonwebtoken

[11] D. Wirtz, "bcrypt.js — README," npmjs.com. [Online]. Available: https://www.npmjs.com/package/bcryptjs

[12] express-validator Contributors, "express-validator Documentation," express-validator.github.io. [Online]. Available: https://express-validator.github.io/docs/

[13] D. Govett, "PDFKit Documentation," pdfkit.org. [Online]. Available: https://pdfkit.org/

[14] National Payments Corporation of India, "UPI Linking Specifications (Deep Linking / Intent)," npci.org.in. [Online]. Available: https://www.npci.org.in/

[15] Microsoft, "Playwright Documentation," playwright.dev. [Online]. Available: https://playwright.dev/docs/intro

[16] Mermaid Contributors, "Mermaid Diagram Syntax — Flowcharts and Entity Relationship Diagrams," mermaid.js.org. [Online]. Available: https://mermaid.js.org/
