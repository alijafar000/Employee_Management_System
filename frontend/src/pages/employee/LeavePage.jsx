import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";
import { api } from "../../services/api.js";

const emptyForm = { type: "Casual", from: "", to: "", description: "" };

export default function LeavePage() {
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState({ msg: "", type: "success" });
  const [submitting, setSubmitting] = useState(false);

  const load = () => api("/api/employee/leaves").then(setLeaves);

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
      await api("/api/employee/leaves", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm(emptyForm);
      setOpen(false);
      setToast({ msg: "Leave request submitted.", type: "success" });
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
          <Button onClick={openForm}>+ Submit leave request</Button>
        </div>

        <Modal
          open={open}
          title="Submit leave request"
          onClose={() => setOpen(false)}
        >
          <form onSubmit={submit} className="grid gap-3">
            <select
              className="field"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              {["Casual", "Sick", "Annual", "Other"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <label className="text-xs text-slate-400">From</label>
            <input
              className="field"
              type="date"
              value={form.from}
              onChange={(e) => setForm({ ...form, from: e.target.value })}
              required
            />
            <label className="text-xs text-slate-400">To</label>
            <input
              className="field"
              type="date"
              value={form.to}
              onChange={(e) => setForm({ ...form, to: e.target.value })}
              required
            />
            <input
              className="field"
              placeholder="Description (optional)"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            <Button className="w-full" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit request"}
            </Button>
          </form>
        </Modal>

        <Card title="My leave requests">
          <div className="overflow-auto">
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
                {leaves.length === 0 && (
                  <tr>
                    <td colSpan="3" className="py-4 text-center text-slate-400">
                      No leave requests yet.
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
