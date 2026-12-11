import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";
import { api } from "../../services/api.js";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState({ msg: "", type: "success" });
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
      form.reset();
      setOpen(false);
      setToast({ msg: "Department added successfully.", type: "success" });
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
          <Button onClick={() => setOpen(true)}>+ Add department</Button>
        </div>

        <Modal
          open={open}
          title="Add department"
          onClose={() => setOpen(false)}
        >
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
          {departments.length === 0 && (
            <p className="py-4 text-center text-slate-400">
              No departments yet.
            </p>
          )}
          {departments.map((d) => (
            <div
              key={d._id}
              className="mb-2 flex items-center justify-between rounded-lg bg-slate-800 p-3"
            >
              <span>{d.name}</span>
              <button
                onClick={async () => {
                  if (!confirm("Delete department?")) return;
                  try {
                    await api(`/api/admin/departments/${d._id}`, {
                      method: "DELETE",
                    });
                    setToast({ msg: "Department deleted.", type: "success" });
                    load();
                  } catch (error) {
                    setToast({ msg: error.message, type: "error" });
                  }
                }}
                className="text-rose-400 hover:text-rose-300"
              >
                Delete
              </button>
            </div>
          ))}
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
