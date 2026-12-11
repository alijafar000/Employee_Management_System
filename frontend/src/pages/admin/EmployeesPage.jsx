import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";
import { api } from "../../services/api.js";

const emptyEmployee = {
  name: "",
  email: "",
  password: "",
  phone: "",
  designation: "",
  department: "",
  joiningDate: "",
};

const fields = [
  ["name", "Full name"],
  ["email", "Email"],
  ["password", "Temporary password"],
  ["phone", "Phone"],
  ["designation", "Designation"],
  ["joiningDate", "Joining date"],
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(null); // null = closed
  const [toast, setToast] = useState({ msg: "", type: "success" });
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    const [employeeData, departmentData] = await Promise.all([
      api("/api/admin/employees"),
      api("/api/admin/departments"),
    ]);
    setEmployees(employeeData);
    setDepartments(departmentData);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const openCreate = () => setForm({ ...emptyEmployee });
  const openEdit = (employee) => setForm({ ...employee });
  const close = () => setForm(null);

  const saveEmployee = async (event) => {
    event.preventDefault();
    const isEditing = Boolean(form._id);
    setSubmitting(true);
    try {
      // Edit ke waqt blank password na bhejein
      const payload = { ...form };
      if (isEditing && !payload.password) delete payload.password;

      await api(
        isEditing ? `/api/admin/employees/${form._id}` : "/api/admin/employees",
        {
          method: isEditing ? "PUT" : "POST",
          body: JSON.stringify(payload),
        },
      );
      setForm(null);
      setToast({
        msg: isEditing ? "Employee updated." : "Employee created.",
        type: "success",
      });
      load();
    } catch (error) {
      setToast({ msg: error.message, type: "error" });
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
            month: "long",
            year: "numeric",
          }),
        }),
      });
      setToast({ msg: "Salary updated.", type: "success" });
      load();
    } catch (error) {
      setToast({ msg: error.message, type: "error" });
    }
  };

  return (
    <>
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
                    key === "password"
                      ? "password"
                      : key === "joiningDate"
                        ? "date"
                        : key === "email"
                          ? "email"
                          : "text"
                  }
                  placeholder={
                    form._id && key === "password"
                      ? "Password unchanged"
                      : label
                  }
                  value={form[key] || ""}
                  onChange={(e) =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  required={!form._id || key !== "password"}
                />
              ))}
              <select
                className="field md:col-span-2"
                value={form.department?._id || form.department || ""}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
              >
                <option value="">No department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.name}
                  </option>
                ))}
              </select>
              <Button className="md:col-span-2" disabled={submitting}>
                {submitting
                  ? "Saving..."
                  : form._id
                    ? "Save changes"
                    : "Create employee"}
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
                {employees.map((employee) => (
                  <tr key={employee._id}>
                    <td>
                      {employee.name}
                      <small>{employee.email}</small>
                    </td>
                    <td>{employee.department?.name || "-"}</td>
                    <td>₹{employee.salary?.amount || 0}</td>
                    <td>
                      <button
                        onClick={() => openEdit(employee)}
                        className="mr-3 text-emerald-400 hover:text-emerald-300"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => updateSalary(employee)}
                        className="mr-3 text-sky-400 hover:text-sky-300"
                      >
                        Salary
                      </button>
                      <button
                        onClick={async () => {
                          if (!confirm("Delete employee?")) return;
                          try {
                            await api(
                              `/api/admin/employees/${employee._id}`,
                              { method: "DELETE" },
                            );
                            setToast({
                              msg: "Employee deleted.",
                              type: "success",
                            });
                            load();
                          } catch (error) {
                            setToast({ msg: error.message, type: "error" });
                          }
                        }}
                        className="text-rose-400 hover:text-rose-300"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-4 text-center text-slate-400">
                      No employees yet.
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
