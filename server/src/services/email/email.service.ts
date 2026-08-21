import { getEmailTransporter } from '../../config/email.js';
import { ENV } from '../../config/env.js';
import { ILead, IConsultation } from '@habique/shared';

const getEmailHeader = (title: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #F4F1EB; color: #171717; margin: 0; padding: 20px; line-height: 1.6; }
    .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid rgba(23,23,23,0.08); border-radius: 4px; overflow: hidden; }
    .header { background-color: #171717; color: #F4F1EB; padding: 32px 24px; text-align: center; }
    .logo { font-size: 24px; letter-spacing: 4px; font-weight: 700; margin: 0; color: #A58B68; }
    .tagline { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #A58B68; margin-top: 6px; }
    .content { padding: 32px 24px; }
    .badge { display: inline-block; background: #F4F1EB; color: #6B675F; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; padding: 4px 12px; border-radius: 2px; margin-bottom: 16px; }
    .h1 { font-size: 22px; font-weight: 600; margin: 0 0 16px 0; color: #171717; }
    .info-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    .info-table td { padding: 10px 12px; border-bottom: 1px solid #F4F1EB; font-size: 14px; }
    .info-table td.label { width: 35%; color: #6B675F; font-weight: 500; }
    .info-table td.value { color: #171717; font-weight: 600; }
    .footer { background: #F4F1EB; padding: 20px 24px; text-align: center; font-size: 12px; color: #6B675F; }
    .button { display: inline-block; background: #171717; color: #FFFFFF !important; padding: 12px 28px; text-decoration: none; font-size: 13px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; margin-top: 16px; border-radius: 2px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">HABIQUE</div>
      <div class="tagline">Unique Habitats. Thoughtfully Designed.</div>
    </div>
    <div class="content">
      <div class="badge">${title}</div>
`;

const getEmailFooter = () => `
    </div>
    <div class="footer">
      <p style="margin: 0;">Habique Architecture & Bespoke Interior Design Studio</p>
      <p style="margin: 4px 0 0 0;">This is an automated communication from Habique Platform.</p>
    </div>
  </div>
</body>
</html>
`;

export class EmailService {
  /**
   * Send notification to admin regarding a newly received lead
   */
  public static async sendLeadNotification(lead: ILead): Promise<void> {
    try {
      const transporter = getEmailTransporter();
      const subject = `[New Lead - ${lead.source.toUpperCase()}] ${lead.name} (${lead.projectType || 'General Enquiry'})`;

      const html = `
        ${getEmailHeader('New Project Enquiry Received')}
        <h1 class="h1">New Qualified Lead</h1>
        <p>A new enquiry has been submitted through the Habique digital platform.</p>
        
        <table class="info-table">
          <tr><td class="label">Name:</td><td class="value">${lead.name}</td></tr>
          <tr><td class="label">Phone:</td><td class="value">${lead.phone}</td></tr>
          <tr><td class="label">Email:</td><td class="value">${lead.email}</td></tr>
          <tr><td class="label">Project Type:</td><td class="value">${lead.projectType || 'N/A'}</td></tr>
          <tr><td class="label">Location:</td><td class="value">${lead.location || 'N/A'}</td></tr>
          <tr><td class="label">Area (sq.ft):</td><td class="value">${lead.area || 'N/A'}</td></tr>
          <tr><td class="label">Budget:</td><td class="value">${lead.budget || 'N/A'}</td></tr>
          <tr><td class="label">Source:</td><td class="value">${lead.source}</td></tr>
          ${lead.message ? `<tr><td class="label">Message:</td><td class="value">${lead.message}</td></tr>` : ''}
        </table>

        ${
          lead.estimatorDetails
            ? `
          <div style="background: #F4F1EB; padding: 14px; border-radius: 4px; margin-top: 12px;">
            <p style="margin: 0 0 6px 0; font-weight: 600; font-size: 13px;">Estimator Breakdown:</p>
            <p style="margin: 0; font-size: 13px;">Estimate Range: $${lead.estimatorDetails.estimatedCostRange.min.toLocaleString()} - $${lead.estimatorDetails.estimatedCostRange.max.toLocaleString()}</p>
            <p style="margin: 4px 0 0 0; font-size: 12px; color: #6B675F;">Preference: ${lead.estimatorDetails.designPreference} | City: ${lead.estimatorDetails.city}</p>
          </div>
        `
            : ''
        }

        <a href="${ENV.CLIENT_URL}/admin/leads" class="button">View in Admin Portal</a>
        ${getEmailFooter()}
      `;

      await transporter.sendMail({
        from: ENV.SMTP_FROM,
        to: ENV.ADMIN_EMAIL,
        subject,
        html,
      });
      console.log(`✉️ Admin lead notification email dispatched for lead: ${lead.email}`);
    } catch (error) {
      console.error('Failed to send admin lead email (non-fatal):', error);
    }
  }

  /**
   * Send acknowledgment to the prospective client
   */
  public static async sendLeadConfirmation(lead: ILead): Promise<void> {
    try {
      const transporter = getEmailTransporter();
      const subject = `Thank You for Connecting with Habique`;

      const html = `
        ${getEmailHeader('Consultation Acknowledgment')}
        <h1 class="h1">Dear ${lead.name},</h1>
        <p>Thank you for expressing interest in Habique. We have received your project details and our design director will review your requirements.</p>
        
        <p>At Habique, we approach each home as an architectural habitat tailored around how you live and experience space. One of our senior architects will reach out within 24 business hours to schedule your preliminary design consultation.</p>

        <table class="info-table">
          <tr><td class="label">Project Type:</td><td class="value">${lead.projectType || 'Architecture / Interior'}</td></tr>
          <tr><td class="label">Location:</td><td class="value">${lead.location || 'Pending site confirmation'}</td></tr>
          <tr><td class="label">Status:</td><td class="value">Under Review by Design Team</td></tr>
        </table>

        <p style="margin-top: 24px; font-size: 13px; color: #6B675F;">
          If you have immediate architectural plans or mood boards, you may reply directly to this email.
        </p>

        <a href="${ENV.CLIENT_URL}/projects" class="button">Explore Our Portfolio</a>
        ${getEmailFooter()}
      `;

      await transporter.sendMail({
        from: ENV.SMTP_FROM,
        to: lead.email,
        subject,
        html,
      });
      console.log(`✉️ Client acknowledgment email dispatched to: ${lead.email}`);
    } catch (error) {
      console.error('Failed to send client confirmation email (non-fatal):', error);
    }
  }

  /**
   * Send consultation confirmation
   */
  public static async sendConsultationConfirmation(consultation: IConsultation): Promise<void> {
    try {
      const transporter = getEmailTransporter();
      const subject = `Confirmed: Your Habique Design Consultation`;

      const html = `
        ${getEmailHeader('Design Consultation Scheduled')}
        <h1 class="h1">Consultation Request Confirmed</h1>
        <p>Dear ${consultation.name},</p>
        <p>We have successfully scheduled your consultation session with our design team.</p>

        <table class="info-table">
          <tr><td class="label">Type:</td><td class="value">${consultation.consultationType}</td></tr>
          <tr><td class="label">Preferred Date:</td><td class="value">${consultation.preferredDate}</td></tr>
          <tr><td class="label">Preferred Time:</td><td class="value">${consultation.preferredTime}</td></tr>
          <tr><td class="label">Status:</td><td class="value">Confirmed</td></tr>
        </table>

        <p style="font-size: 13px; color: #6B675F;">
          Our team will share the meeting invite and conference link or studio location details shortly.
        </p>
        ${getEmailFooter()}
      `;

      await transporter.sendMail({
        from: ENV.SMTP_FROM,
        to: consultation.email,
        subject,
        html,
      });
    } catch (error) {
      console.error('Failed to send consultation confirmation email (non-fatal):', error);
    }
  }
}
