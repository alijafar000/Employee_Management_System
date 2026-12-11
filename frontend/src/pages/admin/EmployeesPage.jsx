import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Card from "../../components/common/Card.jsx";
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
  const [form, setForm] = useState(null);
  const [message, setMessage] = useState("");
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
  const saveEmployee = async (event) => {
    event.preventDefault();
    const isEditing = Boolean(form._id);
    await api(
      isEditing ? `/api/admin/employees/${form._id}` : "/api/admin/employees",
      { method: isEditing ? "PUT" : "POST", body: JSON.stringify(form) },
    );
    setForm(null);
    load();
  };
  const updateSalary = async (employee) => {
    const amount = prompt("Monthly salary", employee.salary?.amount || 0);
    if (amount === null) return;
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
    load();
  };
  return (
    <div className="space-y-5">
      <Button onClick={() => setForm(form ? null : { ...emptyEmployee })}>
        {form ? "Close form" : "+ Add employee"}
      </Button>
      {form && (
        <Card title={form._id ? "Edit employee" : "Add employee"}>
          <form onSubmit={saveEmployee} className="grid gap-3 md:grid-cols-3">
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
                  form._id && key === "password" ? "Password unchanged" : label
                }
                value={form[key] || ""}
                onChange={(event) =>
                  setForm({ ...form, [key]: event.target.value })
                }
                required={!form._id || key !== "password"}
              />
            ))}
            <select
              className="field"
              value={form.department?._id || form.department || ""}
              onChange={(event) =>
                setForm({ ...form, department: event.target.value })
              }
            >
              <option value="">No department</option>
              {departments.map((department) => (
                <option key={department._id} value={department._id}>
                  {department.name}
                </option>
              ))}
            </select>
            <Button>{form._id ? "Save changes" : "Create employee"}</Button>
          </form>
        </Card>
      )}
      <Card title="Employee directory">
        {message && <p className="mb-3 text-sm text-emerald-300">{message}</p>}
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
                      onClick={() => setForm(employee)}
                      className="mr-3 text-emerald-400"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => updateSalary(employee)}
                      className="mr-3 text-sky-400"
                    >
                      Salary
                    </button>
                    <button
                      onClick={async () => {
                        if (confirm("Delete employee?")) {
                          await api(`/api/admin/employees/${employee._id}`, {
                            method: "DELETE",
                          });
                          setMessage("Employee deleted.");
                          load();
                        }
                      }}
                      className="text-rose-400"
                    >
                      Delete
                    </button>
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
