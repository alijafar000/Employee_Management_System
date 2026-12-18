import { useCallback, useEffect, useState } from "react";
import Card from "../../components/common/Card.jsx";
import { api, clearApiCache } from "../../services/api.js";
import { showPopup } from "../../components/common/GlobalUI.jsx";

export default function AttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const load = useCallback(async () => {
    const [emp, att] = await Promise.all([
      api("/api/admin/employees"),
      api(`/api/admin/attendance?date=${date}`),
    ]);
    setEmployees(emp);
    setAttendance(att);
  }, [date]);

  useEffect(() => { load().catch(console.error); }, [load]);

  const statusFor = (id) =>
    attendance.find((item) => item.employee?._id === id)?.status || "";

  const save = async (employee, status) => {
    try {
      await api("/api/admin/attendance", {
        method: "PUT",
        body: JSON.stringify({ employee, date, status }),
      });
      clearApiCache();
      showPopup("Attendance marked.", "success");
      load();
    } catch (error) {
      showPopup(error.message, "error");
    }
  };

  return (
    <Card title="Daily attendance">
      <input
        className="field mb-4 max-w-xs"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      {employees.map((emp) => (
        <div key={emp._id} className="mb-2 flex items-center justify-between rounded-lg bg-slate-800 p-3">
          <span>{emp.name}<small>{emp.email}</small></span>
          <select
            className="field w-36"
            value={statusFor(emp._id)}
            onChange={(e) => save(emp._id, e.target.value)}
          >
            <option value="">Mark status</option>
            {["Present", "Absent", "Leave", "Sick"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      ))}
    </Card>
  );
}
