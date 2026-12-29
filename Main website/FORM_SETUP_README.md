# Application Form Setup Guide

This guide will help you set up the multi-step application form on your website that submits data to Google Sheets.

## Files Created

1. **companies.html** (updated) - Marketing page with CTA buttons
2. **apply.html** (new) - Dedicated application form page with 2-step wizard
3. **form-styles.css** - Styling for the application form and step wizard
4. **form-wizard.js** - JavaScript for multi-step navigation and validation
5. **form-handler.js** - JavaScript to handle form submission
6. **google-apps-script.gs** - Google Apps Script for receiving form data

## Setup Steps

### Step 1: Prepare Your Google Sheet

1. Create a new Google Sheet or open an existing one
2. The script will automatically create a tab named "Applications" with proper headers
3. Or manually create a tab named "Applications" with these headers in row 1:
   ```
   Timestamp | Name | Position | Company | Accelerator/Incubator | Email | LinkedIn Profile | WhatsApp | Bottleneck Domain | Challenges | Resources | What's Been Tried | Success Criteria | Consent
   ```

### Step 2: Deploy Google Apps Script

1. Open your Google Sheet
2. Click on **Extensions > Apps Script**
3. Delete any existing code in the editor
4. Copy and paste the entire content from `google-apps-script.gs`
5. Click the **disk icon** to save
6. Click **Deploy > New deployment**
7. Click the **gear icon** next to "Select type" and choose **Web app**
8. Configure the deployment:
   - **Description**: "Expats with Roots Application Form Handler"
   - **Execute as**: Select "Me"
   - **Who has access**: Select "Anyone"
9. Click **Deploy**
10. Click **Authorize access** and follow the prompts
11. **IMPORTANT**: Copy the **Web App URL** that appears (it will look like: `https://script.google.com/macros/s/...`)

### Step 3: Update the Website Code

1. Open `form-handler.js`
2. Find this line near the top:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with your actual Web App URL from Step 2
4. Save the file

### Step 4: Upload to Your Web Server

Upload these files to your web server:
- `companies.html` (updated)
- `apply.html` (new)
- `form-styles.css` (new)
- `form-wizard.js` (new)
- `form-handler.js` (new, with URL updated)

Make sure they're in the same directory as your other website files (Main website folder).

### Step 5: Test the Form

1. Open your website in a browser
2. Navigate to the Companies page
3. Scroll to the application form
4. Fill out the form with test data
5. Click "Submit Application"
6. Check your Google Sheet - a new row should appear with the test data
7. If successful, you'll see a success message on the website

## Features

### Multi-Step Wizard

The form uses a modern 2-step wizard interface:

**Step 1: Basic Information**
- Visual progress indicator showing current step
- Fields: Name, Position, Company, Accelerator, Email, LinkedIn, WhatsApp
- Next button with validation
- Smooth animations between steps

**Step 2: Discovery Form**
- Bottleneck domain selection
- Challenge descriptions
- Resources and attempted solutions
- Success criteria definition
- Legal consent checkbox
- Previous and Submit buttons

### User Experience Features

- ✅ Progress indicator with icons
- ✅ Step-by-step validation (validates Step 1 before moving to Step 2)
- ✅ Back/Next navigation buttons
- ✅ Smooth transitions and animations
- ✅ Clear error messages for invalid fields
- ✅ Auto-scroll to top of form on step change
- ✅ Mobile-responsive design
- ✅ Form state preserved when going back

### Form Fields

**Section 1: Basic Information**
- Name (required)
- Current Position (required)
- Company (required)
- Accelerator/Incubator Affiliation (optional, with "Other" option)
- Email (required, validated)
- LinkedIn Profile (required, validated)
- WhatsApp Mobile Number (optional)

**Section 2: Discovery Form**
- Biggest bottleneck domain (3 radio options)
- Specific challenges (long text)
- Resources dedicated (short text)
- What's been tried (long text)
- Success criteria (long text)
- Legal consent checkbox (required)

### Built-in Validation

- Required field validation
- Email format validation
- LinkedIn URL validation
- Real-time form feedback
- Success/error notifications

### User Experience Features

- Clean, professional design matching your brand colors
- Responsive design (mobile-friendly)
- Loading states during submission
- Success/error notifications
- Form reset after successful submission
- Smooth scrolling to form section

## Email Notifications (Built-in)

The system automatically sends two emails when someone submits the application:

### 1. Applicant Confirmation Email
Sent to the applicant's email address with:
- ✅ Confirmation that application was received
- 📅 What happens next (timeline and process)
- 📝 Application summary
- 💡 Tips for preparing for discovery session
- 📧 Contact information

### 2. Admin Notification Email
Sent to `info@expatswithroots.com` with:
- 🚀 New application alert
- 👤 Complete contact information
- 🎯 All discovery form responses
- ✅ Next steps checklist
- Direct links to email and LinkedIn

### Customizing Email Settings

To change the admin notification recipient:

1. Open `google-apps-script.gs` in the Apps Script editor
2. Find the `sendAdminNotification` function (around line 100)
3. Change this line:
   ```javascript
   var recipient = 'info@expatswithroots.com'; // Your admin email
   ```
4. Save and redeploy (Deploy > Manage deployments > Edit > Version: New version > Deploy)

### Email Templates

Both emails use professional HTML templates with:
- Branded colors (navy blue #000080)
- Responsive design
- Clear formatting
- Call-to-action links
- Footer with contact information

You can customize the email content by editing the HTML in the respective functions.

## Troubleshooting

### Form doesn't submit
- Check browser console for errors (F12 > Console tab)
- Verify the GOOGLE_SCRIPT_URL in `form-handler.js` is correct
- Ensure Google Apps Script is deployed as "Anyone" can access

### Data not appearing in Google Sheet
- Check the Apps Script execution logs (Apps Script editor > Executions)
- Verify the sheet has a tab named "Applications"
- Check that the script has permission to edit the sheet

### Permission errors
- Re-authorize the Google Apps Script
- Make sure "Execute as: Me" is selected in deployment settings

### Form validation issues
- Check that all required fields are filled
- Verify email format (must contain @ and domain)
- Verify LinkedIn URL contains "linkedin.com"

## Customization

### Changing Form Fields
Edit `companies.html` to add/remove fields, then update:
- `form-handler.js` - Update the `formData` object
- `google-apps-script.gs` - Update the column headers and rowData array

### Changing Styles
Edit `form-styles.css` to customize colors, spacing, fonts, etc.

### Changing Validation Rules
Edit the `validateFormData` function in `form-handler.js`

## Security Notes

- The form uses `mode: 'no-cors'` which is necessary for Apps Script
- All data is transmitted over HTTPS
- The Apps Script URL is public but only accepts POST requests
- Add additional server-side validation in Apps Script if needed for sensitive data

## Support

For issues or questions:
- Check the browser console for error messages
- Check Google Apps Script execution logs
- Email: info@expatswithroots.com

---

**Last Updated**: May 2026  
**Version**: 1.0
