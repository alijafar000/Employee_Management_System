import { useEffect, useState } from "react";
import Card from "../../components/common/Card.jsx";
import { api } from "../../services/api.js";
export default function AdminDashboardPage() {
  const [summary, setSummary] = useState({
    employees: 0,
    departments: 0,
    leaves: [],
  });
  useEffect(() => {
    api("/api/admin/dashboard").then(setSummary).catch(console.error);
  }, []);
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Employees", summary.employees],
          ["Departments", summary.departments],
          ["Leave requests", summary.leaves.length],
        ].map(([label, value]) => (
          <Card key={label} title={label}>
            <p className="text-4xl font-bold text-emerald-400">{value}</p>
          </Card>
        ))}
      </div>
      <Card title="Recent leave requests">
        <div className="overflow-auto">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {summary.leaves.slice(0, 5).map((leave) => (
                <tr key={leave._id}>
                  <td>{leave.employee?.name}</td>
                  <td>{leave.type}</td>
                  <td>{leave.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
