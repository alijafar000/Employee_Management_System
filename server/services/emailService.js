// emailService.js

const isEmailConfigured = () => Boolean(process.env.BREVO_API_KEY);

export const sendTaskAssignedEmail = async ({ employee, task }) => {
  if (!isEmailConfigured()) {
    console.warn(
      "Brevo API key is not configured. Task email notification was skipped.",
    );
    return false;
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "api-key": process.env.BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: "EmployeeMS Admin",
          email: process.env.EMAIL_FROM, // Yahan aapki verified Gmail ID aayegi
        },
        to: [
          {
            email: employee.email,
            name: employee.name,
          },
        ],
        subject: `New task assigned: ${task.title}`,
        htmlContent: `
          <div style="font-family: sans-serif; color: #333; line-height: 1.6;">
            <h2>Hello ${employee.name},</h2>
            <p>A new task has been assigned to you.</p>
            <div style="background: #f4f4f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Title:</strong> ${task.title}</p>
              <p><strong>Category:</strong> ${task.category || "General"}</p>
              <p><strong>Due date:</strong> ${new Date(task.dueDate).toLocaleDateString("en-IN")}</p>
              <p><strong>Description:</strong> ${task.description}</p>
            </div>
            <p>Please sign in to the EmployeeMS portal to accept and update this task.</p>
            <p><strong>Link:</strong> <a href="https://employee-management-system-1-ztnv.onrender.com">Visit EMS Page</a>
            <br/>
            <p>Best regards,<br/><strong>Admin Jafar</strong><br/>Employee Management System</p>
            <p style="font-size: 12px; color: #888;">This is an automated notification.</p>
          </div>
        `,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Brevo Email Error:", data.message || data);
      return false;
    }

    console.log(`Email sent successfully to ${employee.email}. Message ID: ${data.messageId}`);
    return true;
  } catch (error) {
    console.error("Task email could not be sent:", error.message);
    return false;
  }
};
