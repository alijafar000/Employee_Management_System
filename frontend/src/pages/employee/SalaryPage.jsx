import { useAuth } from "../../hooks/useAuth.js";
import Card from "../../components/common/Card.jsx";
export default function SalaryPage() {
  const { user } = useAuth();
  return (
    <Card title="Monthly salary">
      <p className="text-4xl font-bold text-emerald-400">
        ₹{user.salary?.amount || 0}
      </p>
      <p className="mt-3 text-slate-400">
        {user.salary?.month || "Salary details have not been uploaded yet."}
      </p>
    </Card>
  );
}
