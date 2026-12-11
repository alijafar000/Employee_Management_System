import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";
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
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState({ msg: "", type: "success" });
  const [submitting, setSubmitting] = useState(false);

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

  const openForm = () => {
    setForm(emptyForm);
    setOpen(true);
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const response = await api("/api/admin/tasks", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setToast({
        msg: response.message || "Task assigned successfully.",
        type: "success",
      });
      setForm(emptyForm);
      setOpen(false);
      load();
    } catch (error) {
      setToast({ msg: error.message, type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="space-y-5">
        <div>
          <Button onClick={openForm}>+ Assign task</Button>
        </div>

        <Modal open={open} title="Assign a task" onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="grid gap-3">
            <input
              className="field"
              placeholder="Task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              autoFocus
            />
            <select
              className="field"
              value={form.employee}
              onChange={(e) => setForm({ ...form, employee: e.target.value })}
              required
            >
              <option value="">Select employee</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.name} — {emp.email}
                </option>
              ))}
            </select>
            <input
              className="field"
              placeholder="Category (optional)"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <input
              className="field"
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              required
            />
            <textarea
              className="field"
              rows="3"
              placeholder="Task description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />
            <Button className="w-full" disabled={submitting}>
              {submitting ? "Assigning..." : "Assign task"}
            </Button>
          </form>
        </Modal>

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
                {tasks.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-4 text-center text-slate-400">
                      No tasks assigned yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Toast
        message={toast.msg}
        type={toast.type}
        onClose={() => setToast({ msg: "", type: "success" })}
      />
    </>
  );
}
