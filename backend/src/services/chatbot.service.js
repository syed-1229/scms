import Announcement from "../models/Announcement.js";

import collegeConfig from "../config/college.js";
import ROLES from "../constants/roles.js";
import { findStudentForUser } from "../helpers/currentProfile.js";

import studentPortal from "./student-portal/studentPortal.service.js";

/*
|--------------------------------------------------------------------------
| Help Chatbot (rule-based, no AI)
|--------------------------------------------------------------------------
| Each intent has weighted keywords. The message is matched against them,
| the best-scoring intent answers, and answers adapt to the caller's role.
| Students additionally get a few live numbers from their own records.
*/

const INTENTS = [
  {
    id: "greeting",
    keywords: { hi: 1, hello: 1, hey: 1, "good morning": 1, "good evening": 1, namaste: 1 },
  },
  {
    id: "thanks",
    keywords: { thanks: 2, "thank you": 2, thx: 2, great: 1, ok: 0.5 },
  },
  {
    id: "attendance",
    keywords: { attendance: 3, present: 1, absent: 1, bunk: 1, "classes attended": 2, analytics: 1 },
  },
  {
    id: "payment",
    keywords: { pay: 3, payment: 3, upi: 3, cash: 2, utr: 3, transaction: 2, gpay: 2, phonepe: 2, paytm: 2 },
  },
  {
    id: "fees",
    keywords: { fee: 3, fees: 3, due: 2, dues: 2, pending: 1, balance: 2, paid: 1 },
  },
  {
    id: "report",
    keywords: { result: 3, results: 3, marks: 2, grade: 2, grades: 2, report: 3, download: 2, pdf: 2, transcript: 2, exam: 1 },
  },
  {
    id: "announcements",
    keywords: { announcement: 3, announcements: 3, notice: 3, notices: 3, news: 2, circular: 2, updates: 1 },
  },
  {
    id: "timetable",
    keywords: { timetable: 3, schedule: 2, "time table": 3, lecture: 1, lectures: 1, class: 1, classes: 1 },
  },
  {
    id: "contact",
    keywords: { contact: 3, phone: 2, call: 2, email: 2, address: 2, office: 1, reach: 2, location: 2, helpdesk: 2 },
  },
  {
    id: "account",
    keywords: { login: 3, "log in": 3, "sign in": 3, password: 3, forgot: 2, register: 2, account: 1, logout: 2 },
  },
  {
    id: "about",
    keywords: { about: 2, college: 1, institute: 1, institution: 1, scms: 2, "what is": 1 },
  },
];

const SUGGESTIONS = {
  [ROLES.STUDENT]: [
    "How do I check my attendance?",
    "Where can I see my fees?",
    "How can I download my result?",
    "Where are announcements?",
    "How do I make a payment?",
    "How can I contact the college?",
  ],
  [ROLES.FACULTY]: [
    "How do I take attendance?",
    "How do I add exam results?",
    "How do I post an announcement?",
    "Where is my timetable?",
    "How can I contact the college?",
  ],
  [ROLES.ADMIN]: [
    "How do I verify a payment?",
    "How do I post an announcement?",
    "Where is attendance?",
    "How can I contact the college?",
  ],
  guest: [
    "How do I log in?",
    "What is this portal?",
    "How can I contact the college?",
    "How do I check my attendance?",
  ],
};

const normalize = (text) =>
  ` ${String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

const detectIntent = (message) => {
  const text = normalize(message);
  let best = { id: "fallback", score: 0 };

  INTENTS.forEach((intent) => {
    const score = Object.entries(intent.keywords).reduce(
      (sum, [keyword, weight]) => (text.includes(` ${keyword} `) ? sum + weight : sum),
      0
    );

    if (score > best.score) {
      best = { id: intent.id, score };
    }
  });

  return best.id;
};

const rupees = (value) => `₹${(Number(value) || 0).toLocaleString("en-IN")}`;

const contactText = () => {
  const lines = [
    collegeConfig.phone && `Phone: ${collegeConfig.phone}`,
    collegeConfig.email && `Email: ${collegeConfig.email}`,
    collegeConfig.address && `Address: ${collegeConfig.address}`,
    collegeConfig.officeHours && `Office hours: ${collegeConfig.officeHours}`,
  ].filter(Boolean);

  return lines.length
    ? `You can reach ${collegeConfig.name} here:\n${lines.join("\n")}`
    : `Please visit the ${collegeConfig.name} administration office for help — contact details haven't been published on the portal yet.`;
};

/*
|--------------------------------------------------------------------------
| Answers
|--------------------------------------------------------------------------
*/

const guestOnly = (topic) => ({
  reply: `Please log in to see your ${topic}. Once you're signed in, everything is available from your dashboard.`,
  links: [{ label: "Log in", to: "/login" }],
});

const answer = async (intent, role, student) => {
  const isStudent = role === ROLES.STUDENT;
  const isStaff = role === ROLES.FACULTY || role === ROLES.ADMIN;

  switch (intent) {
    case "greeting":
      return {
        reply: `Hi! I'm the ${collegeConfig.shortName} help assistant. Ask me about attendance, fees, payments, results, announcements or how to contact the college.`,
      };

    case "thanks":
      return { reply: "You're welcome! Anything else I can help with?" };

    case "attendance": {
      if (isStaff) {
        return {
          reply: "Open Attendance from the sidebar. Use “Take Attendance” to record a session for a subject, or edit an existing session from the list.",
          links: [{ label: "Attendance", to: "/attendance" }],
        };
      }

      if (!isStudent) return guestOnly("attendance");

      let reply = "Open My Attendance from the sidebar to see your overall percentage, subject-wise and monthly charts, and every class record.";

      if (student) {
        const { summary } = await studentPortal.getAttendance(student);
        reply = summary.total
          ? `Your overall attendance is ${summary.percentage}% (${summary.attended} of ${summary.total} classes attended, ${summary.absent} absent).\n\n${reply}`
          : `No attendance has been recorded for you yet.\n\n${reply}`;
      }

      return { reply, links: [{ label: "My Attendance", to: "/my-attendance" }] };
    }

    case "fees": {
      if (role === ROLES.ADMIN) {
        return {
          reply: "Student fee records are under Finance → Student Fees. You can assign fee structures, record payments and verify payments submitted by students.",
          links: [{ label: "Student Fees", to: "/student-fees" }],
        };
      }

      if (!isStudent) {
        return role
          ? { reply: "Fee details are available to students and the admin office." }
          : guestOnly("fee details");
      }

      let reply = "Open My Fees to see every fee assigned to you with paid, pending and payment status.";

      if (student) {
        const { summary } = await studentPortal.getFees(student);
        reply = `You have ${rupees(summary.pendingAmount)} pending out of ${rupees(summary.totalAmount)} total${
          summary.awaitingVerification
            ? `, and ${rupees(summary.awaitingVerification)} awaiting verification`
            : ""
        }.\n\n${reply}`;
      }

      return { reply, links: [{ label: "My Fees", to: "/my-fees" }] };
    }

    case "payment": {
      if (role === ROLES.ADMIN) {
        return {
          reply: "Open Student Fees. Rows with payments awaiting verification show a “Verify” button — approve once the cash is received or the UPI UTR matches your bank statement.",
          links: [{ label: "Student Fees", to: "/student-fees" }],
        };
      }

      if (!isStudent) {
        return role
          ? { reply: "Payments are made by students from their My Fees page." }
          : guestOnly("fees and make payments");
      }

      return {
        reply:
          "Go to My Fees and click “Pay” on a fee.\n\n• Cash: create a cash request and pay at the accounts office. It's marked paid once the office confirms it.\n• UPI: pay with your UPI app using the details shown, then enter the UPI transaction ID (UTR). The office verifies it before it counts as paid.",
        links: [{ label: "My Fees", to: "/my-fees" }],
      };
    }

    case "report": {
      if (isStaff) {
        return {
          reply: role === ROLES.ADMIN
            ? "Exam results are managed under Records → Exam Results."
            : "Open Exam Results to add, edit or delete marks for your subjects' exams. Exams lists the exams scheduled for your subjects.",
          links: [
            { label: "Exam Results", to: "/exam-results" },
            ...(role === ROLES.FACULTY ? [{ label: "Exams", to: "/exams" }] : []),
          ],
        };
      }

      if (!isStudent) return guestOnly("results");

      return {
        reply: "Open My Report to see your results, attendance and fee summary. Click “Download PDF” to save a copy generated from your latest records. Exam-wise marks are also on My Results.",
        links: [
          { label: "My Report", to: "/my-report" },
          { label: "My Results", to: "/my-results" },
        ],
      };
    }

    case "announcements": {
      if (!role) return guestOnly("announcements");

      const latest = await Announcement.findOne()
        .sort({ announcementDate: -1, createdAt: -1 })
        .select("title announcementDate")
        .lean();

      const manage = isStaff
        ? " Use “New Announcement” there to post one; you can edit or delete your own posts."
        : "";

      return {
        reply: `${
          latest ? `Latest: “${latest.title}”.\n\n` : "There are no announcements yet.\n\n"
        }All announcements are on the Announcements page.${manage}`,
        links: [{ label: "Announcements", to: "/announcements" }],
      };
    }

    case "timetable":
      if (role === ROLES.ADMIN) {
        return {
          reply: "Timetables are managed under Academics → Timetables.",
          links: [{ label: "Timetables", to: "/timetables" }],
        };
      }

      if (!role) return guestOnly("timetable");

      return {
        reply: "Open My Timetable from the sidebar to see your weekly class schedule.",
        links: [{ label: "My Timetable", to: "/my-timetable" }],
      };

    case "contact":
      return { reply: contactText() };

    case "account":
      return role
        ? {
            reply: "You're signed in. Change your password from your profile (click your name in the top-right). Use “Sign out” at the bottom of the sidebar to log out.",
            links: [{ label: "Profile", to: "/profile" }],
          }
        : {
            reply: "Click “Login” in the top navigation and sign in with your college email and password. Forgot it? Use “Forgot password?” on the login page.",
            links: [{ label: "Log in", to: "/login" }],
          };

    case "about":
      return {
        reply: `${collegeConfig.name} uses this portal for attendance, results, fees and announcements. Students, faculty and the admin office each get their own dashboard.`,
        links: [{ label: "About", to: "/about" }],
      };

    default:
      return {
        reply: "Sorry, I didn't catch that. I can help with attendance, fees, payments, results and reports, announcements, timetable and contact details. Try one of the suggestions below.",
      };
  }
};

/*
|--------------------------------------------------------------------------
| Entry Point
|--------------------------------------------------------------------------
*/

const reply = async (message, authUser) => {
  const role = authUser?.role || null;
  const intent = detectIntent(message);

  const student =
    role === ROLES.STUDENT ? await findStudentForUser(authUser) : null;

  const result = await answer(intent, role, student);

  return {
    intent,
    reply: result.reply,
    links: result.links || [],
    suggestions: SUGGESTIONS[role || "guest"],
  };
};

const getSuggestions = (authUser) => SUGGESTIONS[authUser?.role || "guest"];

export default { reply, getSuggestions };
