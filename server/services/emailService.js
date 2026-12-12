// emailService.js
import { Resend } from "resend";

// Initialize Resend (Ye har baar call pe check karega, par safe hai)
const getResendClient = () => {
  if (!process.env.RESEND_API_KEY) return null;
  return new Resend(process.env.RESEND_API_KEY);
};

const isEmailConfigured = () => Boolean(process.env.RESEND_API_KEY);

export const sendTaskAssignedEmail = async ({ employee, task }) => {
  if (!isEmailConfigured()) {
    console.warn(
      "Resend API key is not configured. Task email notification was skipped.",
    );
    return false;
  }

  try {
    const resend = getResendClient();

    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || "onboarding@resend.dev",
      to: employee.email,
      subject: `New task assigned: ${task.title}`,
      // Resend me text ya html bhej sakte hain
      text: `Hello ${employee.name},\n\nA new task has been assigned to you.\n\nTitle: ${task.title}\nCategory: ${task.category || "General"}\nDue date: ${new Date(task.dueDate).toLocaleDateString("en-IN")}\nDescription: ${task.description}\n\nPlease sign in to the EmployeeMS portal to accept and update this task.\n\nBest regards,\nAdmin Jafar\nEmployee Management System\n\nThis is an automated notification.`,
    });

    // Resend response me error aata hai toh handle karlo
    if (data.error) {
      console.error("Task email could not be sent:", data.error.message);
      return false;
    }

    console.log(`Email sent successfully to ${employee.email}. ID: ${data.data?.id}`);
    return true;
  } catch (error) {
    console.error("Task email could not be sent:", error.message);
    return false;
  }
};
