import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface EmailParams {
  fullName: string;
  registrationId: string;
  department: string;
  semester: string;
  tlNumber: string;
  email: string;
}

export async function sendConfirmationEmail({
  fullName,
  registrationId,
  department,
  semester,
  tlNumber,
  email,
}: EmailParams) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY is not defined. Email confirmation is skipped.");
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>IEEE VAST Hackathon Registration Successful</title>
      <style>
        body {
          margin: 0;
          padding: 0;
          background-color: #071018;
          font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          color: #e2e8f0;
        }
        .container {
          max-width: 620px;
          margin: 0 auto;
          padding: 40px 20px;
        }
        .card {
          background: linear-gradient(145deg, #101827, #0b1019);
          border: 1px solid rgba(6, 182, 212, 0.28);
          border-radius: 14px;
          padding: 32px;
          box-shadow: 0 18px 50px rgba(0, 0, 0, 0.38);
        }
        .header {
          text-align: center;
          margin-bottom: 28px;
        }
        .logo {
          font-size: 24px;
          font-weight: 900;
          color: #06b6d4;
          letter-spacing: 2px;
          text-transform: uppercase;
        }
        .logo-sub {
          color: #10b981;
        }
        .title {
          margin-top: 12px;
          color: #ffffff;
          font-size: 22px;
          font-weight: 800;
        }
        .track {
          color: #f59e0b;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        .copy {
          color: #cbd5e1;
          font-size: 15px;
          line-height: 1.65;
        }
        .highlight {
          color: #06b6d4;
          font-weight: 700;
        }
        .details-box {
          margin: 26px 0;
          padding: 20px;
          border-left: 4px solid #06b6d4;
          border-radius: 8px;
          background-color: rgba(6, 182, 212, 0.07);
        }
        .detail-row {
          margin-bottom: 12px;
          font-size: 14px;
        }
        .detail-row:last-child {
          margin-bottom: 0;
        }
        .label {
          display: inline-block;
          width: 145px;
          color: #94a3b8;
          font-weight: 600;
        }
        .value {
          color: #ffffff;
          font-weight: 700;
        }
        .registration-id {
          border-radius: 5px;
          background: rgba(16, 185, 129, 0.14);
          color: #10b981;
          font-family: monospace;
          padding: 3px 7px;
        }
        .footer {
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          color: #64748b;
          font-size: 12px;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          <div class="header">
            <div class="logo">IEEE<span class="logo-sub"> VAST</span></div>
            <div class="title">Hackathon Registration Confirmed</div>
            <div class="track">Artificial Intelligence for Social Impact</div>
          </div>

          <div class="copy">
            Hello <span class="highlight">${fullName}</span>,<br><br>
            Thank you for registering for the <strong>IEEE Hackathon Challenge</strong> at <strong>Vidya Academy of Science and Technology</strong>. Your registration for <strong>AI-Powered Misinformation Analyzer: Debugging Misunderstood News on Social Media</strong> has been received.
          </div>

          <div class="details-box">
            <div class="detail-row">
              <span class="label">Registration ID:</span>
              <span class="value registration-id">${registrationId}</span>
            </div>
            <div class="detail-row">
              <span class="label">Department:</span>
              <span class="value">${department}</span>
            </div>
            <div class="detail-row">
              <span class="label">Semester:</span>
              <span class="value">${semester}</span>
            </div>
            <div class="detail-row">
              <span class="label">TL Number:</span>
              <span class="value">${tlNumber}</span>
            </div>
            <div class="detail-row">
              <span class="label">Date:</span>
              <span class="value">Stay tuned</span>
            </div>
            <div class="detail-row">
              <span class="label">Venue:</span>
              <span class="value">To be announced</span>
            </div>
          </div>

          <div class="copy">
            Further instructions about the final date, venue, and check-in process will be shared soon.
            <br><br>
            Regards,<br>
            <span class="highlight">IEEE VAST Student Branch</span>
          </div>

          <div class="footer">
            This is an automated email from the IEEE VAST Hackathon Registration Portal.
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    const data = await resend.emails.send({
      from: "IEEE VAST Hackathon <noreply@resend.dev>",
      to: email,
      subject: "IEEE VAST Hackathon Registration Successful",
      html: htmlContent,
    });
    return data;
  } catch (error) {
    console.error("Resend API email error:", error);
    return null;
  }
}
