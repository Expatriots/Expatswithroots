/**
 * Google Apps Script for Expats with Roots Application Form
 *
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Delete any existing code and paste this entire script
 * 4. Click "Deploy" > "New deployment"
 * 5. Choose "Web app" as the type
 * 6. Set "Execute as" to "Me"
 * 7. Set "Who has access" to "Anyone"
 * 8. Click "Deploy"
 * 9. Copy the Web App URL
 * 10. Paste it in form-handler.js where it says 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'
 *
 * SHEET SETUP:
 * Make sure your Google Sheet has a tab named "Applications" with these column headers in row 1:
 * Timestamp | Name | Position | Company | Accelerator | Email | LinkedIn | WhatsApp |
 * Bottleneck Domain | Challenges | Resources | Tried | Success Criteria | Consent
 */

function doPost(e) {
  try {
    // Parse the incoming JSON data
    var data = JSON.parse(e.postData.contents);

    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Applications');

    // If the sheet doesn't exist, create it with headers
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('Applications');
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Position',
        'Company',
        'Accelerator/Incubator',
        'Email',
        'LinkedIn Profile',
        'WhatsApp',
        'Bottleneck Domain',
        'Challenges',
        'Resources',
        'What\'s Been Tried',
        'Success Criteria',
        'Consent'
      ]);

      // Format header row
      var headerRange = sheet.getRange(1, 1, 1, 14);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#000080');
      headerRange.setFontColor('#FFFFFF');
    }

    // Prepare the row data
    var rowData = [
      new Date(data.timestamp),
      data.name || '',
      data.position || '',
      data.company || '',
      data.accelerator || '',
      data.email || '',
      data.linkedin || '',
      data.whatsapp || '',
      data.bottleneck || '',
      data.challenges || '',
      data.resources || '',
      data.tried || '',
      data.success || '',
      data.consent ? 'Yes' : 'No'
    ];

    // Append the row to the sheet
    sheet.appendRow(rowData);

    // Auto-resize columns for better readability
    sheet.autoResizeColumns(1, 14);

    // Send email notifications
    sendApplicantConfirmation(data);
    sendAdminNotification(data);

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Application submitted successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Log the error
    Logger.log('Error: ' + error.toString());

    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Send confirmation email to the applicant
 */
function sendApplicantConfirmation(data) {
  var subject = 'Application Received - Expats with Roots Spring 2026 Cohort';

  var htmlBody = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #000080; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { background: #f9f9f9; padding: 30px 20px; }
        .card { background: white; padding: 20px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #000080; }
        .card h3 { margin-top: 0; color: #000080; }
        .footer { background: #f0f0f0; padding: 20px; text-align: center; font-size: 14px; color: #666; border-radius: 0 0 8px 8px; }
        .button { display: inline-block; background: #000080; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 15px 0; }
        .highlight { color: #000080; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✓ Application Received!</h1>
        </div>

        <div class="content">
          <p>Dear <strong>${data.name}</strong>,</p>

          <p>Thank you for applying to join the <span class="highlight">Spring 2026 Cohort</span> at Expats with Roots!</p>

          <p>We've successfully received your application for <strong>${data.company}</strong> and our team is excited to review it.</p>

          <div class="card">
            <h3>📅 What Happens Next?</h3>
            <p><strong>1. Application Review</strong> - Our team will carefully review your submission</p>
            <p><strong>2. Discovery Session</strong> - We'll contact you within a week to schedule your free discovery session</p>
            <p><strong>3. Expert Matching</strong> - We'll connect you with the perfect expert from our network</p>
          </div>

          <div class="card">
            <h3>📝 Your Application Summary</h3>
            <p><strong>Company:</strong> ${data.company}</p>
            <p><strong>Position:</strong> ${data.position}</p>
            <p><strong>Primary Challenge:</strong> ${data.bottleneck || 'Not specified'}</p>
          </div>

          <p>If you have any questions before we reach out, please don't hesitate to contact us at <a href="mailto:info@expatswithroots.com" style="color: #000080;">info@expatswithroots.com</a></p>

          <p>We look forward to helping you accelerate your venture!</p>

          <p>Best regards,<br>
          <strong>The Expats with Roots Team</strong></p>
        </div>

        <div class="footer">
          <p>Expats with Roots - Connecting Egyptian Expats to Build Egypt's Future</p>
          <p>📧 info@expatswithroots.com | 🌐 expatswithroots.com</p>
          <p style="font-size: 12px; margin-top: 15px;">This email was sent because you submitted an application on our website. If you believe this was sent in error, please contact us.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    MailApp.sendEmail({
      to: data.email,
      subject: subject,
      htmlBody: htmlBody
    });
    Logger.log('Confirmation email sent to: ' + data.email);
  } catch (error) {
    Logger.log('Error sending confirmation email: ' + error.toString());
  }
}

/**
 * Send notification email to admin/team
 */
function sendAdminNotification(data) {
  var recipient = 'info@expatswithroots.com'; // Your admin email
  var subject = '🚀 New Application: ' + data.name + ' from ' + data.company;

  var htmlBody = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 700px; margin: 0 auto; padding: 20px; }
        .header { background: #000080; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; }
        .section { background: white; padding: 15px; margin: 15px 0; border-radius: 6px; border-left: 4px solid #000080; }
        .section h3 { margin-top: 0; color: #000080; }
        .field { margin: 10px 0; }
        .label { font-weight: bold; color: #555; }
        .value { color: #333; }
        .priority { background: #fff3cd; border-left-color: #ffc107; }
        .footer { background: #f0f0f0; padding: 15px; text-align: center; font-size: 14px; color: #666; border-radius: 0 0 8px 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>🎉 New Application Received!</h2>
          <p style="margin: 5px 0;">Spring 2026 Cohort</p>
        </div>

        <div class="content">
          <div class="section priority">
            <h3>⚡ Quick Summary</h3>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Company:</strong> ${data.company}</p>
            <p><strong>Position:</strong> ${data.position}</p>
            <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
            <p><strong>Primary Bottleneck:</strong> ${data.bottleneck || 'Not specified'}</p>
          </div>

          <div class="section">
            <h3>👤 Contact Information</h3>
            <div class="field">
              <span class="label">Email:</span> <span class="value">${data.email}</span>
            </div>
            <div class="field">
              <span class="label">LinkedIn:</span> <span class="value"><a href="${data.linkedin}">${data.linkedin}</a></span>
            </div>
            <div class="field">
              <span class="label">WhatsApp:</span> <span class="value">${data.whatsapp || 'Not provided'}</span>
            </div>
            <div class="field">
              <span class="label">Accelerator:</span> <span class="value">${data.accelerator || 'None'}</span>
            </div>
          </div>

          <div class="section">
            <h3>🎯 Discovery Information</h3>
            <div class="field">
              <span class="label">Bottleneck Domain:</span><br>
              <span class="value">${data.bottleneck || 'Not specified'}</span>
            </div>
            <div class="field">
              <span class="label">Challenges:</span><br>
              <span class="value">${data.challenges || 'Not provided'}</span>
            </div>
            <div class="field">
              <span class="label">Current Resources:</span><br>
              <span class="value">${data.resources || 'Not provided'}</span>
            </div>
            <div class="field">
              <span class="label">What's Been Tried:</span><br>
              <span class="value">${data.tried || 'Not provided'}</span>
            </div>
            <div class="field">
              <span class="label">Success Criteria:</span><br>
              <span class="value">${data.success || 'Not provided'}</span>
            </div>
          </div>

          <div class="section">
            <h3>✅ Next Steps</h3>
            <p>1. Review the application details above</p>
            <p>2. Check the Google Sheet for complete information</p>
            <p>3. Contact ${data.name} within a week to schedule discovery session</p>
            <p>4. Match with appropriate expert from the network</p>
          </div>

          <p style="text-align: center; margin-top: 20px;">
            <strong>Note:</strong> A confirmation email has been automatically sent to ${data.email}
          </p>
        </div>

        <div class="footer">
          <p>Expats with Roots - Application Management System</p>
          <p>View full details in your Google Sheet</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      htmlBody: htmlBody
    });
    Logger.log('Admin notification sent to: ' + recipient);
  } catch (error) {
    Logger.log('Error sending admin notification: ' + error.toString());
  }
}

/**
 * Test function to verify the script works
 * Run this from the Apps Script editor to test
 */
function testDoPost() {
  var testData = {
    timestamp: new Date().toISOString(),
    name: 'Test User',
    position: 'CEO',
    company: 'Test Company',
    accelerator: 'AUC Venture Lab',
    email: 'test@example.com',
    linkedin: 'https://linkedin.com/in/testuser',
    whatsapp: '+20 123 456 7890',
    bottleneck: 'Digital product Growth',
    challenges: 'Test challenges',
    resources: 'Test resources',
    tried: 'Test tried',
    success: 'Test success',
    consent: true
  };

  var testEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };

  var result = doPost(testEvent);
  Logger.log(result.getContent());
}
