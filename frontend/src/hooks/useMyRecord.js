import { useEffect, useState } from "react";

import { meApi } from "../api/me.api";
import { useAuth } from "../context/AuthContext";
import { ROLES } from "../constants";
import getId from "../utils/getId";

// Loads the student/faculty record linked to the logged-in account
function useOwnRecord(role) {
  const { user } = useAuth();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    if (user.role !== role) {
      setRecord(null);
      setLoading(false);
      return undefined;
    }

    setLoading(true);

    meApi
      .profile()
      .then((profile) => alive && setRecord(profile ? { ...profile, id: getId(profile) } : null))
      .catch(() => alive && setRecord(null))
      .finally(() => alive && setLoading(false));

    return () => {
      alive = false;
    };
  }, [user.role, user.email, role]);

  return { record, loading };
}

export function useMyStudentRecord() {
  return useOwnRecord(ROLES.STUDENT);
}

export function useMyFacultyRecord() {
  return useOwnRecord(ROLES.FACULTY);
}

export default useMyStudentRecord;
