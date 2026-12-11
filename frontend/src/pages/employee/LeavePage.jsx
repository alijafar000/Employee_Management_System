import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import { api } from "../../services/api.js";
export default function LeavePage() {
  const [leaves, setLeaves] = useState([]),
    [form, setForm] = useState({
      type: "Casual",
      from: "",
      to: "",
      description: "",
    });
  const load = () => api("/api/employee/leaves").then(setLeaves);
  useEffect(() => {
    load().catch(console.error);
  }, []);
  const submit = async (event) => {
    event.preventDefault();
    await api("/api/employee/leaves", {
      method: "POST",
      body: JSON.stringify(form),
    });
    setForm({ type: "Casual", from: "", to: "", description: "" });
    load();
  };
  return (
    <div className="space-y-5">
      <Card title="Submit leave request">
        <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
          <select
            className="field"
            value={form.type}
            onChange={(event) => setForm({ ...form, type: event.target.value })}
          >
            {["Casual", "Sick", "Annual", "Other"].map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
          <input
            className="field"
            type="date"
            value={form.from}
            onChange={(event) => setForm({ ...form, from: event.target.value })}
            required
          />
          <input
            className="field"
            type="date"
            value={form.to}
            onChange={(event) => setForm({ ...form, to: event.target.value })}
            required
          />
          <input
            className="field"
            placeholder="Description"
            value={form.description}
            onChange={(event) =>
              setForm({ ...form, description: event.target.value })
            }
          />
          <Button>Submit request</Button>
        </form>
      </Card>
      <Card title="My leave requests">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Dates</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave._id}>
                <td>{leave.type}</td>
                <td>
                  {new Date(leave.from).toLocaleDateString()} –{" "}
                  {new Date(leave.to).toLocaleDateString()}
                </td>
                <td>{leave.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
