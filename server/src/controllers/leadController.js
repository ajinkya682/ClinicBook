import { validationResult } from 'express-validator';
import NewsletterSubscriber from '../models/NewsletterSubscriber.js';
import ClinicLead from '../models/ClinicLead.js';
import { uploadBufferStream } from '../services/cloudinary.js';
import { sendEmail } from '../services/nodemailer.js';
import config from '../config/config.js';
import AppError from '../utils/AppError.js';

/**
 * 1. newsletterSubscribe
 * Accepts email, validates format, creates/updates NewsletterSubscriber document.
 */
export const newsletterSubscribe = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    const { email } = req.body;

    // Use findOneAndUpdate with upsert true to register subscriber
    const subscriber = await NewsletterSubscriber.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      { $set: { isActive: true, subscribedAt: new Date() } },
      { new: true, upsert: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Subscribed to our newsletter successfully.',
      subscriber,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 2. submitContactForm
 * Accepts name, email, phone (optional), subject, message.
 * Creates ClinicLead with source contactForm.
 * Sends a notification email to the admin and a confirmation email to the user.
 */
export const submitContactForm = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    const { name, email, phone, subject, message } = req.body;

    // Save lead to database
    const lead = new ClinicLead({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone ? phone.trim() : undefined,
      source: 'contactForm',
      message: `[Subject: ${subject || 'No Subject'}] ${message}`,
      status: 'new',
    });
    await lead.save();

    // Prepare email HTML templates
    const adminEmailAddress = config.smtp.from || 'admin@clinicbook.com';
    const userEmailAddress = email.toLowerCase().trim();

    // Notification Email to Admin
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <div style="background-color: #0d9488; color: white; padding: 20px; text-align: center;">
          <h2 style="margin: 0; font-size: 24px;">New Contact Query Received</h2>
          <p style="margin: 5px 0 0; font-size: 14px; opacity: 0.9;">ClinicBook Platform Lead Management</p>
        </div>
        <div style="padding: 24px; background-color: #ffffff;">
          <p style="margin-top: 0;">Hello Admin,</p>
          <p>A new inquiry has been submitted via the ClinicBook landing page contact form. Below are the details:</p>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0; width: 120px;">Name:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Email:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Phone:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${phone || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Subject:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${subject || 'General Inquiry'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0; vertical-align: top;">Message:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
          <p style="margin-bottom: 0;">Please follow up with the lead as soon as possible.</p>
        </div>
        <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
          This is an automated platform alert from ClinicBook Lead Capture Engine.
        </div>
      </div>
    `;

    // Confirmation Email to User
    const userEmailHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <div style="background-color: #0d9488; color: white; padding: 20px; text-align: center;">
          <h2 style="margin: 0; font-size: 24px;">Thank You for Contacting Us!</h2>
          <p style="margin: 5px 0 0; font-size: 14px; opacity: 0.9;">We have received your message</p>
        </div>
        <div style="padding: 24px; background-color: #ffffff;">
          <p style="margin-top: 0;">Dear ${name},</p>
          <p>Thank you for reaching out to ClinicBook. We have received your inquiry regarding <strong>"${subject || 'General Inquiry'}"</strong>.</p>
          <p>Our representative will review your message and get back to you within 24 to 48 business hours.</p>
          <div style="margin: 24px 0; padding: 16px; background-color: #f8fafc; border-left: 4px solid #0d9488; border-radius: 4px;">
            <p style="margin: 0 0 8px; font-weight: bold; color: #0d9488;">Your message copy:</p>
            <p style="margin: 0; font-style: italic; color: #475569;">"${message}"</p>
          </div>
          <p>If you have any urgent queries, please feel free to email our helpdesk at <a href="mailto:support@clinicbook.com">support@clinicbook.com</a>.</p>
          <p style="margin-bottom: 0; margin-top: 20px;">Best Regards,<br><strong>Team ClinicBook</strong></p>
        </div>
        <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
          &copy; 2024 ClinicBook Technologies Pvt Ltd. All rights reserved.
        </div>
      </div>
    `;

    // Send emails concurrently
    await Promise.all([
      sendEmail(adminEmailAddress, `[LEAD-CONTACT] ${subject || 'New Contact Form'} - ${name}`, adminEmailHtml),
      sendEmail(userEmailAddress, 'We have received your message - ClinicBook', userEmailHtml),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Contact form submitted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 3. submitCareerApplication
 * Accepts name, email, phone, linkedinUrl, positionTitle, coverNote, and resume file.
 * Uploads resume to Cloudinary 'careers' folder.
 * Sends email to careers inbox with application details and Cloudinary resume link.
 */
export const submitCareerApplication = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        errors: errors.array().map((err) => ({ field: err.path, message: err.msg })),
      });
    }

    if (!req.file) {
      return next(new AppError('Resume PDF file is required.', 400));
    }

    const { name, email, phone, linkedinUrl, positionTitle, coverNote } = req.body;

    // Upload PDF resume buffer to Cloudinary careers folder
    const uploadResult = await uploadBufferStream(req.file.buffer, 'careers');
    const resumeUrl = uploadResult.secure_url || uploadResult.url;

    // Send Email to Careers Inbox
    const careersInbox = 'careers@clinicbook.com';
    const careersHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <div style="background-color: #0f172a; color: white; padding: 20px; text-align: center;">
          <h2 style="margin: 0; font-size: 24px;">New Job Application</h2>
          <p style="margin: 5px 0 0; font-size: 14px; opacity: 0.9; color: #38bdf8;">Position: ${positionTitle}</p>
        </div>
        <div style="padding: 24px; background-color: #ffffff;">
          <p style="margin-top: 0;">Hello HR Team,</p>
          <p>A new candidate has submitted their application profile for the position of <strong>${positionTitle}</strong>. Here are their details:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0; width: 150px;">Candidate Name:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Email Address:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Phone Number:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0;">LinkedIn Profile:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">
                ${linkedinUrl ? `<a href="${linkedinUrl}" target="_blank">${linkedinUrl}</a>` : 'Not Provided'}
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #f8fafc; font-weight: bold; border-bottom: 1px solid #e2e8f0; vertical-align: top;">Cover Note:</td>
              <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; white-space: pre-wrap;">${coverNote || 'N/A'}</td>
            </tr>
          </table>

          <div style="text-align: center; margin: 25px 0;">
            <a href="${resumeUrl}" target="_blank" style="background-color: #0284c7; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
              View & Download Resume PDF
            </a>
          </div>
        </div>
        <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
          This is an automated recruitment platform notification from ClinicBook.
        </div>
      </div>
    `;

    await sendEmail(careersInbox, `[CAREER-APPLICATION] ${positionTitle} - ${name}`, careersHtml);

    return res.status(201).json({
      success: true,
      message: 'Your career application has been submitted successfully.',
      resumeUrl,
    });
  } catch (error) {
    next(error);
  }
};
