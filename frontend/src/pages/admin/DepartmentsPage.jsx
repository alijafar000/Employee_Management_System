import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import { api } from "../../services/api.js";
export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const load = () => api("/api/admin/departments").then(setDepartments);
  useEffect(() => {
    load().catch(console.error);
  }, []);
  const add = async (event) => {
    event.preventDefault();
    await api("/api/admin/departments", {
      method: "POST",
      body: JSON.stringify({ name: event.target.name.value }),
    });
    event.target.reset();
    load();
  };
  return (
    <div className="space-y-5">
      <Card title="Add department">
        <form onSubmit={add} className="flex gap-3">
          <input
            name="name"
            className="field"
            placeholder="Department name"
            required
          />
          <Button>Add</Button>
        </form>
      </Card>
      <Card title="Departments">
        {departments.map((department) => (
          <div
            key={department._id}
            className="mb-2 flex items-center justify-between rounded-lg bg-slate-800 p-3"
          >
            <span>{department.name}</span>
            <button
              onClick={async () => {
                if (confirm("Delete department?")) {
                  await api(`/api/admin/departments/${department._id}`, {
                    method: "DELETE",
                  });
                  load();
                }
              }}
              className="text-rose-400"
            >
              Delete
            </button>
          </div>
        ))}
      </Card>
    </div>
  );
}
