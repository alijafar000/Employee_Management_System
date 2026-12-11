import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import TaskStatusBadge from "../../components/tasks/TaskStatusBadge.jsx";
import { api } from "../../services/api.js";
const emptyForm = {
  title: "",
  description: "",
  category: "",
  dueDate: "",
  employee: "",
};
export default function TasksPage() {
  const [employees, setEmployees] = useState([]),
    [tasks, setTasks] = useState([]),
    [form, setForm] = useState(emptyForm),
    [message, setMessage] = useState("");
  const load = async () => {
    const [employeeData, taskData] = await Promise.all([
      api("/api/admin/employees"),
      api("/api/admin/tasks"),
    ]);
    setEmployees(employeeData);
    setTasks(taskData);
  };
  useEffect(() => {
    load().catch(console.error);
  }, []);
  const submit = async (event) => {
  event.preventDefault();
  try {
    const response = await api("/api/admin/tasks", {
      method: "POST",
      body: JSON.stringify(form),
    });

    // Clear the form first using a fresh object
    setForm({
      title: "",
      description: "",
      category: "",
      dueDate: "",
      employee: "",
    });

    setMessage(response?.message || "Task assigned successfully!");
    await load();
  } catch (error) {
    console.error("Submit error:", error);
    setMessage(error?.message || "Failed to assign task");
  }
};
  return (
    <div className="space-y-5">
      <Card title="Assign a task">
        <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
          <input
            className="field"
            placeholder="Task title"
            value={form.title}
            onChange={(event) =>
              setForm({ ...form, title: event.target.value })
            }
            required
          />
          <select
            className="field"
            value={form.employee}
            onChange={(event) =>
              setForm({ ...form, employee: event.target.value })
            }
            required
          >
            <option value="">Select employee</option>
            {employees.map((employee) => (
              <option key={employee._id} value={employee._id}>
                {employee.name} — {employee.email}
              </option>
            ))}
          </select>
          <input
            className="field"
            placeholder="Category"
            value={form.category}
            onChange={(event) =>
              setForm({ ...form, category: event.target.value })
            }
          />
          <input
            className="field"
            type="date"
            value={form.dueDate}
            onChange={(event) =>
              setForm({ ...form, dueDate: event.target.value })
            }
            required
          />
          <textarea
            className="field md:col-span-2"
            rows="3"
            placeholder="Task description"
            value={form.description}
            onChange={(event) =>
              setForm({ ...form, description: event.target.value })
            }
            required
          />
          <Button>Assign task</Button>
        </form>
        {message && <p className="mt-3 text-sm text-emerald-300">{message}</p>}
      </Card>
      <Card title="All employee tasks">
        <div className="overflow-auto">
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Employee</th>
                <th>Due date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task._id}>
                  <td>
                    {task.title}
                    <small>{task.category || "General"}</small>
                  </td>
                  <td>
                    {task.employee?.name}
                    <small>{task.employee?.email}</small>
                  </td>
                  <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                  <td>
                    <TaskStatusBadge status={task.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
