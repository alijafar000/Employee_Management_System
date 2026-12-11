import { useEffect, useState } from "react";
import Card from "../../components/common/Card.jsx";
import { api } from "../../services/api.js";
export default function LeavesPage() {
  const [leaves, setLeaves] = useState([]);
  const load = () => api("/api/admin/leaves").then(setLeaves);
  useEffect(() => {
    load().catch(console.error);
  }, []);
  const update = async (id, status) => {
    await api(`/api/admin/leaves/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
    load();
  };
  return (
    <Card title="Leave requests">
      <div className="overflow-auto">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Type</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave._id}>
                <td>{leave.employee?.name}</td>
                <td>{leave.type}</td>
                <td>
                  {new Date(leave.from).toLocaleDateString()} –{" "}
                  {new Date(leave.to).toLocaleDateString()}
                </td>
                <td>{leave.status}</td>
                <td>
                  {leave.status === "Pending" && (
                    <>
                      <button
                        onClick={() => update(leave._id, "Approved")}
                        className="mr-3 text-emerald-400"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => update(leave._id, "Rejected")}
                        className="text-rose-400"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
