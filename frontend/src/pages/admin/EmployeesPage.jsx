import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import Modal from "../../components/common/Modal.jsx";
import { api, clearApiCache } from "../../services/api.js";
import { showPopup } from "../../components/common/GlobalUI.jsx";

const emptyEmployee = {
  name: "", email: "", password: "", phone: "",
  designation: "", department: "", joiningDate: "",
};
const fields = [
  ["name", "Full name"], ["email", "Email"], ["password", "Temporary password"],
  ["phone", "Phone"], ["designation", "Designation"], ["joiningDate", "Joining date"],
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    const [emp, dep] = await Promise.all([
      api("/api/admin/employees"),
      api("/api/admin/departments"),
    ]);
    setEmployees(emp);
    setDepartments(dep);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const openCreate = () => setForm({ ...emptyEmployee });
  const openEdit = (emp) => setForm({ ...emp });
  const close = () => setForm(null);

  const saveEmployee = async (event) => {
    event.preventDefault();
    const isEditing = Boolean(form._id);
    setSubmitting(true);
    try {
      const payload = { ...form };
      if (isEditing && !payload.password) delete payload.password;
      await api(
        isEditing ? `/api/admin/employees/${form._id}` : "/api/admin/employees",
        { method: isEditing ? "PUT" : "POST", body: JSON.stringify(payload) },
      );
      clearApiCache();
      setForm(null);
      showPopup(isEditing ? "Employee updated." : "Employee created.", "success");
      load();
    } catch (error) {
      showPopup(error.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const updateSalary = async (employee) => {
    const amount = prompt("Monthly salary", employee.salary?.amount || 0);
    if (amount === null) return;
    try {
      await api(`/api/admin/employees/${employee._id}/salary`, {
        method: "PUT",
        body: JSON.stringify({
          amount: Number(amount),
          month: new Date().toLocaleString("default", {
            month: "long", year: "numeric",
          }),
        }),
      });
      clearApiCache();
      showPopup("Salary updated.", "success");
      load();
    } catch (error) {
      showPopup(error.message, "error");
    }
  };

  const deleteEmployee = async (id) => {
    if (!confirm("Delete employee?")) return;
    try {
      await api(`/api/admin/employees/${id}`, { method: "DELETE" });
      clearApiCache();
      showPopup("Employee deleted.", "success");
      load();
    } catch (error) {
      showPopup(error.message, "error");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <Button onClick={openCreate}>+ Add employee</Button>
      </div>

      <Modal
        open={Boolean(form)}
        title={form?._id ? "Edit employee" : "Add employee"}
        onClose={close}
        size="lg"
      >
        {form && (
          <form onSubmit={saveEmployee} className="grid gap-3 md:grid-cols-2">
            {fields.map(([key, label]) => (
              <input
                key={key}
                className="field"
                type={
                  key === "password" ? "password"
                    : key === "joiningDate" ? "date"
                    : key === "email" ? "email" : "text"
                }
                placeholder={form._id && key === "password" ? "Password unchanged" : label}
                value={form[key] || ""}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                required={!form._id || key !== "password"}
              />
            ))}
            <select
              className="field md:col-span-2"
              value={form.department?._id || form.department || ""}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            >
              <option value="">No department</option>
              {departments.map((d) => (
                <option key={d._id} value={d._id}>{d.name}</option>
              ))}
            </select>
            <Button className="md:col-span-2" disabled={submitting}>
              {submitting ? "Saving..." : form._id ? "Save changes" : "Create employee"}
            </Button>
          </form>
        )}
      </Modal>

      <Card title="Employee directory">
        <div className="overflow-auto">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td>{emp.name}<small>{emp.email}</small></td>
                  <td>{emp.department?.name || "-"}</td>
                  <td>₹{emp.salary?.amount || 0}</td>
                  <td>
                    <button onClick={() => openEdit(emp)} className="mr-3 text-emerald-400">Edit</button>
                    <button onClick={() => updateSalary(emp)} className="mr-3 text-sky-400">Salary</button>
                    <button onClick={() => deleteEmployee(emp._id)} className="text-rose-400">Delete</button>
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
