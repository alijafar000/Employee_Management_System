import { useState } from "react";
import Button from "../components/common/Button.jsx";
import Card from "../components/common/Card.jsx";
import Modal from "../components/common/Modal.jsx";
import Toast from "../components/common/Toast.jsx";
import PasswordForm from "../components/common/PasswordForm.jsx";

export default function SettingsPage() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");

  const handleSuccess = () => {
    setOpen(false);
    setToast("Password updated successfully.");
  };

  return (
    <>
      <Card title="Account settings">
        <p className="mb-4 text-sm text-slate-400">
          Change your account password securely.
        </p>
        <Button onClick={() => setOpen(true)}>Change password</Button>
      </Card>

      <Modal open={open} title="Change password" onClose={() => setOpen(false)}>
        <PasswordForm onSuccess={handleSuccess} />
      </Modal>

      <Toast message={toast} type="success" onClose={() => setToast("")} />
    </>
  );
}
