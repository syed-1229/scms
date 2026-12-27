import PDFDocument from "pdfkit";

import collegeConfig from "../../config/college.js";

/*
|--------------------------------------------------------------------------
| Student Report PDF
|--------------------------------------------------------------------------
| Renders the data returned by studentPortal.getReport(). Built-in PDF
| fonts have no ₹ glyph, so amounts are written as "Rs.".
*/

const COLORS = {
  ink: "#3d1f30",
  muted: "#93697f",
  accent: "#db2777",
  rule: "#f3d1e2",
  zebra: "#fff5fa",
};

const PAGE_MARGIN = 48;

const money = (value) =>
  `Rs. ${(Number(value) || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const pct = (value) => (value === null || value === undefined ? "—" : `${value}%`);

const date = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const fullName = (person) =>
  person ? `${person.firstName || ""} ${person.lastName || ""}`.trim() : "—";

/*
|--------------------------------------------------------------------------
| Layout helpers
|--------------------------------------------------------------------------
*/

const contentWidth = (doc) => doc.page.width - PAGE_MARGIN * 2;

const ensureSpace = (doc, height) => {
  if (doc.y + height > doc.page.height - PAGE_MARGIN) {
    doc.addPage();
  }
};

const sectionTitle = (doc, title) => {
  ensureSpace(doc, 60);
  doc.moveDown(1);
  doc.font("Helvetica-Bold").fontSize(13).fillColor(COLORS.accent).text(title, PAGE_MARGIN);
  doc
    .moveTo(PAGE_MARGIN, doc.y + 3)
    .lineTo(PAGE_MARGIN + contentWidth(doc), doc.y + 3)
    .lineWidth(1)
    .strokeColor(COLORS.rule)
    .stroke();
  doc.moveDown(0.6);
};

const keyValueGrid = (doc, pairs) => {
  const colWidth = contentWidth(doc) / 2;
  const rowHeight = 30;

  for (let i = 0; i < pairs.length; i += 2) {
    ensureSpace(doc, rowHeight);
    const y = doc.y;

    pairs.slice(i, i + 2).forEach(([label, value], col) => {
      const x = PAGE_MARGIN + col * colWidth;
      doc.font("Helvetica").fontSize(8).fillColor(COLORS.muted).text(label.toUpperCase(), x, y, {
        width: colWidth - 12,
      });
      doc
        .font("Helvetica-Bold")
        .fontSize(10.5)
        .fillColor(COLORS.ink)
        .text(String(value ?? "—"), x, y + 11, { width: colWidth - 12, ellipsis: true, height: 14 });
    });

    doc.y = y + rowHeight;
  }

  doc.x = PAGE_MARGIN;
};

const table = (doc, columns, rows, emptyText) => {
  const width = contentWidth(doc);
  const totalWeight = columns.reduce((sum, col) => sum + (col.weight || 1), 0);
  const widths = columns.map((col) => (width * (col.weight || 1)) / totalWeight);
  const rowHeight = 20;

  const drawRow = (cells, { header = false, zebra = false } = {}) => {
    ensureSpace(doc, rowHeight);
    const y = doc.y;

    if (header || zebra) {
      doc
        .rect(PAGE_MARGIN, y, width, rowHeight)
        .fill(header ? COLORS.rule : COLORS.zebra);
    }

    let x = PAGE_MARGIN;

    cells.forEach((cell, i) => {
      doc
        .font(header ? "Helvetica-Bold" : "Helvetica")
        .fontSize(header ? 8.5 : 9)
        .fillColor(header ? COLORS.ink : COLORS.ink)
        .text(String(cell ?? "—"), x + 6, y + 6, {
          width: widths[i] - 12,
          align: columns[i].align || "left",
          lineBreak: false,
          ellipsis: true,
        });
      x += widths[i];
    });

    doc.y = y + rowHeight;
  };

  drawRow(columns.map((col) => col.header), { header: true });

  if (rows.length === 0) {
    doc
      .font("Helvetica-Oblique")
      .fontSize(9)
      .fillColor(COLORS.muted)
      .text(emptyText, PAGE_MARGIN + 6, doc.y + 6);
    doc.moveDown(0.5);
  } else {
    rows.forEach((row, index) => drawRow(row, { zebra: index % 2 === 1 }));
  }

  doc.x = PAGE_MARGIN;
};

/*
|--------------------------------------------------------------------------
| Render
|--------------------------------------------------------------------------
*/

const renderStudentReport = (report) => {
  const doc = new PDFDocument({
    size: "A4",
    margin: PAGE_MARGIN,
    bufferPages: true,
    info: {
      Title: `Student Report — ${report.profile.studentId}`,
      Author: collegeConfig.name,
    },
  });

  const { profile, attendance, results, fees } = report;

  // Header
  doc.font("Helvetica-Bold").fontSize(18).fillColor(COLORS.ink).text(collegeConfig.name);

  const contactLine = [collegeConfig.address, collegeConfig.phone, collegeConfig.email]
    .filter(Boolean)
    .join("  ·  ");

  if (contactLine) {
    doc.font("Helvetica").fontSize(9).fillColor(COLORS.muted).text(contactLine);
  }

  doc.moveDown(0.6);
  doc.font("Helvetica-Bold").fontSize(12).fillColor(COLORS.accent).text("Student Academic Report");
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(COLORS.muted)
    .text(`Generated on ${date(report.generatedAt)}`);

  // Student details
  sectionTitle(doc, "Student details");
  keyValueGrid(doc, [
    ["Name", fullName(profile)],
    ["Student ID", profile.studentId],
    ["Department", profile.department ? `${profile.department.departmentCode} — ${profile.department.departmentName}` : "—"],
    ["Course", profile.course ? `${profile.course.courseCode} — ${profile.course.courseName}` : "—"],
    ["Semester", profile.semester],
    ["Status", profile.status ? profile.status[0].toUpperCase() + profile.status.slice(1) : "—"],
    ["Email", profile.email],
    ["Admission date", date(profile.admissionDate)],
  ]);

  // Results
  sectionTitle(doc, "Examination results");
  keyValueGrid(doc, [
    ["Exams recorded", results.summary.exams],
    [
      "Overall",
      results.summary.maxMarks
        ? `${results.summary.marksObtained} / ${results.summary.maxMarks} (${pct(results.summary.percentage)})`
        : "—",
    ],
  ]);
  table(
    doc,
    [
      { header: "Exam", weight: 2.2 },
      { header: "Subject", weight: 1.6 },
      { header: "Type", weight: 1 },
      { header: "Date", weight: 1.1 },
      { header: "Marks", weight: 1, align: "right" },
      { header: "%", weight: 0.7, align: "right" },
      { header: "Grade", weight: 0.7, align: "center" },
    ],
    results.items.map((item) => [
      item.exam.examName,
      item.exam.subject?.subjectCode || "—",
      item.exam.examType,
      date(item.exam.examDate),
      `${item.marksObtained} / ${item.maxMarks}`,
      pct(item.percentage),
      item.grade || "—",
    ]),
    "No results have been recorded yet."
  );

  // Attendance
  sectionTitle(doc, "Attendance");
  keyValueGrid(doc, [
    ["Overall attendance", pct(attendance.summary.percentage)],
    ["Classes recorded", attendance.summary.total],
    ["Present / Late", `${attendance.summary.present} / ${attendance.summary.late}`],
    ["Absent", attendance.summary.absent],
  ]);
  table(
    doc,
    [
      { header: "Subject", weight: 3 },
      { header: "Classes", weight: 1, align: "right" },
      { header: "Attended", weight: 1, align: "right" },
      { header: "Absent", weight: 1, align: "right" },
      { header: "Attendance", weight: 1.2, align: "right" },
    ],
    attendance.bySubject.map((item) => [
      `${item.subjectCode} — ${item.subjectName}`,
      item.total,
      item.attended,
      item.absent,
      pct(item.percentage),
    ]),
    "No attendance has been recorded yet."
  );

  // Fees
  sectionTitle(doc, "Fee summary");
  keyValueGrid(doc, [
    ["Total fees", money(fees.summary.totalAmount)],
    ["Paid", money(fees.summary.paidAmount)],
    ["Pending", money(fees.summary.pendingAmount)],
    ["Awaiting verification", money(fees.summary.awaitingVerification)],
  ]);
  table(
    doc,
    [
      { header: "Course / Semester", weight: 2 },
      { header: "Academic year", weight: 1.2 },
      { header: "Total", weight: 1.1, align: "right" },
      { header: "Paid", weight: 1.1, align: "right" },
      { header: "Pending", weight: 1.1, align: "right" },
      { header: "Status", weight: 0.9, align: "center" },
    ],
    fees.items.map((fee) => [
      fee.feeStructure?.course
        ? `${fee.feeStructure.course.courseCode} — Sem ${fee.feeStructure.semester}`
        : "—",
      fee.feeStructure?.academicYear || "—",
      money(fee.totalAmount),
      money(fee.paidAmount),
      money(fee.pendingAmount),
      fee.status,
    ]),
    "No fees have been assigned yet."
  );

  // Footer on every page
  const range = doc.bufferedPageRange();

  for (let i = range.start; i < range.start + range.count; i += 1) {
    doc.switchToPage(i);
    // Writing inside the bottom margin would otherwise trigger a new page
    doc.page.margins.bottom = 0;
    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor(COLORS.muted)
      .text(
        `${collegeConfig.shortName} · Computer-generated report · Page ${i + 1} of ${range.count}`,
        PAGE_MARGIN,
        doc.page.height - PAGE_MARGIN + 16,
        { width: contentWidth(doc), align: "center", lineBreak: false }
      );
  }

  doc.end();

  return doc;
};

export default renderStudentReport;
