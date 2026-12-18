import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import Modal from "../../components/common/Modal.jsx";
import { api, clearApiCache } from "../../services/api.js";
import { showPopup } from "../../components/common/GlobalUI.jsx";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const load = () => api("/api/admin/departments").then(setDepartments);

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const add = async (event) => {
    event.preventDefault();
    const form = event.target;
    setSubmitting(true);
    try {
      await api("/api/admin/departments", {
        method: "POST",
        body: JSON.stringify({ name: form.name.value }),
      });
      clearApiCache();
      form.reset();
      setOpen(false);
      showPopup("Department added successfully.", "success");
      load();
    } catch (error) {
      showPopup(error.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete department?")) return;
    try {
      await api(`/api/admin/departments/${id}`, { method: "DELETE" });
      clearApiCache();
      showPopup("Department deleted.", "success");
      load();
    } catch (error) {
      showPopup(error.message, "error");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <Button onClick={() => setOpen(true)}>+ Add department</Button>
      </div>

      <Modal open={open} title="Add department" onClose={() => setOpen(false)}>
        <form onSubmit={add} className="space-y-3">
          <input
            name="name"
            className="field"
            placeholder="Department name"
            required
            autoFocus
          />
          <Button className="w-full" disabled={submitting}>
            {submitting ? "Adding..." : "Add department"}
          </Button>
        </form>
      </Modal>

      <Card title="Departments">
        {departments.map((d) => (
          <div
            key={d._id}
            className="mb-2 flex items-center justify-between rounded-lg bg-slate-800 p-3"
          >
            <span>{d.name}</span>
            <button
              onClick={() => remove(d._id)}
              className="text-rose-400 hover:text-rose-300"
            >
              Delete
            </button>
          </div>
        ))}
      </Card>
    </div>
  );
}
