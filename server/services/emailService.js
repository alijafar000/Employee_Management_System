// emailService.js
import nodemailer from "nodemailer";

const isEmailConfigured = () =>
  Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS,
  );

export const sendTaskAssignedEmail = async ({ employee, task }) => {
  if (!isEmailConfigured()) {
    console.warn(
      "SMTP is not configured. Task email notification was skipped.",
    );
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to: employee.email,
      subject: `New task assigned: ${task.title}`,
      text: `Hello ${employee.name},\n\nA new task has been assigned to you.\n\nTitle: ${task.title}\nCategory: ${task.category || "General"}\nDue date: ${new Date(task.dueDate).toLocaleDateString("en-IN")}\nDescription: ${task.description}\n\nPlease sign in to the EmployeeMS portal to accept and update this task.\n\nBest regards,\nAdmin Jafar\nEmployee Management System\n\nThis is an automated notification.`,
    });

    return true;
  } catch (error) {
    console.error("Task email could not be sent:", error.message);
    return false;
  }
};
