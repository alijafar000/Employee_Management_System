import { useAuth } from "../../hooks/useAuth.js";
import Card from "../../components/common/Card.jsx";
export default function ProfilePage() {
  const { user } = useAuth();
  const details = [
    ["Name", user.name],
    ["Email", user.email],
    ["Phone", user.phone],
    ["Department", user.department?.name],
    ["Designation", user.designation],
    [
      "Joining date",
      user.joiningDate ? new Date(user.joiningDate).toLocaleDateString() : "-",
    ],
  ];
  return (
    <Card title="My profile">
      <div className="grid gap-3 md:grid-cols-2">
        {details.map(([label, value]) => (
          <p key={label} className="rounded-lg bg-slate-800 p-3">
            <small>{label}</small>
            {value || "-"}
          </p>
        ))}
      </div>
    </Card>
  );
}
