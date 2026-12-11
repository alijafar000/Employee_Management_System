import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import TaskStatusBadge from "../../components/tasks/TaskStatusBadge.jsx";
import { api } from "../../services/api.js";
export default function MyTasksPage() {
  const [tasks, setTasks] = useState([]),
    [message, setMessage] = useState("");
  const load = () => api("/api/employee/tasks").then(setTasks);
  useEffect(() => {
    load().catch(console.error);
  }, []);
  const updateStatus = async (id, status) => {
    try {
      await api(`/api/employee/tasks/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      setMessage("Task status updated.");
      load();
    } catch (error) {
      setMessage(error.message);
    }
  };
  return (
    <Card title="My assigned tasks">
      {message && <p className="mb-3 text-sm text-emerald-300">{message}</p>}
      <div className="space-y-3">
        {tasks.map((task) => (
          <article key={task._id} className="rounded-lg bg-slate-800 p-4">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h3 className="font-semibold">{task.title}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {task.description}
                </p>
                <small>
                  Due: {new Date(task.dueDate).toLocaleDateString()} ·{" "}
                  {task.category || "General"}
                </small>
              </div>
              <TaskStatusBadge status={task.status} />
            </div>
            {task.status === "Pending" && (
              <Button
                className="mt-4"
                onClick={() => updateStatus(task._id, "Accepted")}
              >
                Accept task
              </Button>
            )}
            {task.status === "Accepted" && (
              <div className="mt-4 flex gap-2">
                <Button onClick={() => updateStatus(task._id, "Completed")}>
                  Mark completed
                </Button>
                <Button
                  variant="danger"
                  onClick={() => updateStatus(task._id, "Failed")}
                >
                  Mark failed
                </Button>
              </div>
            )}
          </article>
        ))}
        {!tasks.length && (
          <p className="text-center text-slate-400">No tasks assigned yet.</p>
        )}
      </div>
    </Card>
  );
}
