import { useState } from "react";
import { api } from "../../services/api.js";
import Button from "./Button.jsx";
import Card from "./Card.jsx";

export default function PasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api("/api/auth/password", {
        method: "PUT",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setMessage("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <Card title="Change password">
      <form onSubmit={submit} className="grid max-w-2xl gap-3 md:grid-cols-3">
        <input
          className="field"
          type="password"
          placeholder="Current password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          required
        />
        <input
          className="field"
          type="password"
          placeholder="New password"
          minLength="6"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          required
        />
        <Button>Update password</Button>
      </form>
      {message && <p className="mt-3 text-sm text-emerald-300">{message}</p>}
    </Card>
  );
}
