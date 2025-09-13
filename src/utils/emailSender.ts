import nodemailer from "nodemailer";

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "ayoub18daoui@gmail.com",
    pass: "sadx geds qwws zbfh",
  },
});

const sendEmail = async (
  receipient: string,
  subject: string,
  message: string,
) => {
  return await transporter.sendMail({
    from: "ayoub18daoui@gmail.com",
    to: receipient,
    subject,
    // text: message,
    html: `<body style="margin:0; padding:0; background-color:#f5f7fa; font-family:Arial, sans-serif;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr>
        <td align="center" style="padding:40px 20px;">
          <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" style="background:#ffffff; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1); padding:40px; text-align:center;">
                        
            <!-- Header -->
            <tr>
              <td style="font-size:24px; font-weight:bold; color:#111827; padding-bottom:10px;">
                Confirm Your Sign Up
              </td>
            </tr>
            
            <!-- Message -->
            <tr>
              <td style="font-size:16px; color:#4b5563; line-height:24px; padding-bottom:30px;">
                Thanks for signing up! Please use the token below to complete your registration:
              </td>
            </tr>
            
            <!-- Token Box -->
            <tr>
              <td style="padding-bottom:30px;">
                <div style="display:inline-block; padding:14px 28px; border-radius:8px; background:#4f46e5; color:#ffffff; font-size:20px; font-weight:bold; letter-spacing:2px;">
                  ${message}
                </div>
              </td>
            </tr>
          
            
            <!-- Footer -->
            <tr>
              <td style="padding-top:40px; font-size:13px; color:#9ca3af; line-height:20px;">
                If you didn’t sign up, you can safely ignore this email.<br>
                &copy; 2025 Your Company, All rights reserved.
              </td>
            </tr>
            
          </table>
        </td>
      </tr>
    </table>
  </body>`,
  });
};

export default sendEmail;
