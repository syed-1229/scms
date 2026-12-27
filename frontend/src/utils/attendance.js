import { ATTENDANCE_TARGET } from "../constants";

// Label + tone for an attendance percentage relative to the target
export function attendanceStanding(percentage) {
  if (percentage === null || percentage === undefined) return null;
  if (percentage >= ATTENDANCE_TARGET) return { tone: "success", label: "On track", meter: "good" };
  if (percentage >= ATTENDANCE_TARGET - 15) return { tone: "warning", label: "Needs attention", meter: "warn" };
  return { tone: "danger", label: "At risk", meter: "bad" };
}
