import { useCallback, useEffect, useState } from "react";
import Card from "../../components/common/Card.jsx";
import { api } from "../../services/api.js";
export default function AttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10)),
    [employees, setEmployees] = useState([]),
    [attendance, setAttendance] = useState([]);
  const load = useCallback(async () => {
    const [employeeData, attendanceData] = await Promise.all([
      api("/api/admin/employees"),
      api(`/api/admin/attendance?date=${date}`),
    ]);
    setEmployees(employeeData);
    setAttendance(attendanceData);
  }, [date]);
  useEffect(() => {
    load().catch(console.error);
  }, [load]);
  const statusFor = (id) =>
    attendance.find((item) => item.employee?._id === id)?.status || "";
  const save = async (employee, status) => {
    await api("/api/admin/attendance", {
      method: "PUT",
      body: JSON.stringify({ employee, date, status }),
    });
    load();
  };
  return (
    <Card title="Daily attendance">
      <input
        className="field mb-4 max-w-xs"
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
      />
      {employees.map((employee) => (
        <div
          key={employee._id}
          className="mb-2 flex items-center justify-between rounded-lg bg-slate-800 p-3"
        >
          <span>
            {employee.name}
            <small>{employee.email}</small>
          </span>
          <select
            className="field w-36"
            value={statusFor(employee._id)}
            onChange={(event) => save(employee._id, event.target.value)}
          >
            <option value="">Mark status</option>
            {["Present", "Absent", "Leave", "Sick"].map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
      ))}
    </Card>
  );
}
