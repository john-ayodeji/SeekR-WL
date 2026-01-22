# Resend Domain Verification Guide for SeekR

## Error You're Seeing

```
The seekr.tech domain is not verified. Please, add and verify your domain on https://resend.com/domains
```

This error occurs because Resend requires domain verification before you can send emails from that domain. Currently, the code is trying to send from `noreply@seekr.tech`, but that domain hasn't been verified with Resend yet.

---

## Step-by-Step Setup Instructions

### 1. Purchase the Domain (if you haven't already)
- You need to own or have access to `seekr.tech` domain
- Purchase from any domain registrar (GoDaddy, Namecheap, Route53, etc.)

### 2. Go to Resend Domains Dashboard
- Visit https://resend.com/domains
- Sign in with your Resend account (create one if needed)

### 3. Add Your Domain
- Click the **"Add Domain"** button
- Enter: `seekr.tech`
- Click **"Add"**

### 4. Add DNS Records
Resend will provide you with DNS records to add. You'll typically need to add these to your domain registrar:

**Common DNS records you'll need to add:**
- **MX Record**: Points mail to Resend servers
- **DKIM Records**: Two CNAME records for email authentication
- **SPF Record**: One TXT record for sender verification

Example DNS records (yours will be different):
```
MX:   10 feedback-smtp.us-east-1.amazonses.com
CNAME: default._domainkey.seekr.tech → dkim.resend.com
CNAME: resend._domainkey.seekr.tech → resend.resend.com
TXT:  v=spf1 include:resend.com ~all
```

### 5. Add DNS Records to Your Domain Registrar

**For most registrars (GoDaddy, Namecheap, etc.):**
1. Log into your domain registrar account
2. Find the DNS or Name Server settings
3. Add the records provided by Resend
4. Save/Apply changes

**Example for Route53 (AWS):**
1. Go to Route53 → Hosted Zones
2. Select your domain
3. Click "Create Records"
4. Add each record from Resend
5. Records propagate in 15 minutes to 48 hours

### 6. Verify Domain in Resend Dashboard
- Go back to https://resend.com/domains
- Click the **"Verify"** or **"Check Status"** button for your domain
- Wait for all records to show as **"Valid"** ✓

**This can take up to 48 hours, but usually happens within 1-2 hours.**

### 7. Update Your Code (if needed)
Your current code is already set to send from `noreply@seekr.tech`. Once the domain is verified, emails will start sending automatically.

If you want to use a different email address:
```typescript
// Current (will work once seekr.tech is verified)
from: 'SeekR <noreply@seekr.tech>'

// Alternative options
from: 'SeekR <hello@seekr.tech>'
from: 'SeekR <support@seekr.tech>'
```

### 8. Test Email Sending
Once verified, test by:
1. Going to your SeekR landing page
2. Entering a test email address
3. Clicking "Notify Me"
4. You should receive the welcome email within seconds

---

## Without Domain Verification?

If you don't want to set up a domain yet, you have two options:

**Option A: Use Resend's Test Domain (for testing only)**
```typescript
// This is free to test with
from: 'SeekR <onboarding@resend.dev>'
```
⚠️ Only works for testing, not production

**Option B: Temporarily Disable Emails**
The code already handles email failures gracefully - emails are optional:
- Users will still be added to the waitlist
- No confirmation emails sent
- Add email later when domain is ready

---

## Resend API Key Setup

Make sure you have your Resend API key in your environment:

1. Go to https://resend.com/api-keys
2. Create a new API key
3. Add it to your project environment variables:
   - In v0: Go to **Vars** section
   - Add: `RESEND_API_KEY` = your API key
4. Save and redeploy

---

## Troubleshooting

**Problem:** Domain keeps saying "Not Verified"
- Wait 24-48 hours (DNS propagation takes time)
- Check that DNS records match exactly what Resend shows
- Make sure you added records to the right domain registrar

**Problem:** Emails still not sending after verification
- Clear browser cache and redeploy
- Check that `RESEND_API_KEY` is set in environment
- Check Resend dashboard → Activity log for errors

**Problem:** Want to use a subdomain instead?
- You can verify `mail.seekr.tech` instead of `seekr.tech`
- Change your code to: `from: 'SeekR <noreply@mail.seekr.tech>'`
- Add the same DNS records for the subdomain

---

## Resources

- Resend Docs: https://resend.com/docs
- Domain Management: https://resend.com/domains
- API Keys: https://resend.com/api-keys
- Email Templates: https://resend.com/docs/templates
