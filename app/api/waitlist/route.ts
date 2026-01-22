import { createClient } from '@/lib/supabase/server'
import { Resend } from 'resend'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()

    if (!email || !email.includes('@')) {
      return Response.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Insert email into waitlist
    const { data, error } = await supabase
      .from('waitlist')
      .insert([{ email }])
      .select()

    if (error) {
      if (error.code === '23505') {
        // Unique constraint violation
        return Response.json(
          { error: 'This email is already on the waitlist!' },
          { status: 400 }
        )
      }
      throw error
    }

    // Send welcome email (skip gracefully if no API key in dev)
    try {
      const apiKey = process.env.RESEND_API_KEY
      if (!apiKey) {
        console.warn('RESEND_API_KEY not set; skipping email send')
      } else {
        const resend = new Resend(apiKey)
        await resend.emails.send({
          from: 'SeekR <noreply@seekr.tech>',
          to: email,
          subject: 'Welcome to SeekR Waitlist! 🚀',
          html: `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="UTF-8">
              <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); color: #fff; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
                .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
                .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
                h1 { margin: 0; font-size: 28px; }
                p { margin: 10px 0; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>SeekR</h1>
                  <p>The Fastest Search Engine</p>
                </div>
                <div class="content">
                  <h2>You're on the Waitlist!</h2>
                  <p>Thank you for your interest in SeekR! We're thrilled to have you on our waitlist.</p>
                  <p>We're working hard to bring you lightning-fast search that respects your privacy and delivers results instantly.</p>
                  <p><strong>What to expect:</strong></p>
                  <ul>
                    <li>Blazingly fast search results</li>
                    <li>Clean, distraction-free interface</li>
                    <li>Privacy-first design</li>
                    <li>Early access to beta features</li>
                  </ul>
                  <p>Stay tuned for updates!</p>
                  <p><em>- The SeekR Team</em></p>
                </div>
                <div class="footer">
                  <p>Follow us on social media for updates: <a href="https://twitter.com/deji_devv">Twitter</a> | <a href="https://blog.johnayodeji.dev">Blog</a></p>
                </div>
              </div>
            </body>
          </html>
        `,
        })
      }
    } catch (emailError) {
      console.error('Email sending failed:', emailError)
      // Still return success even if email fails
    }

    return Response.json(
      { 
        success: true, 
        message: 'Successfully added to waitlist! Check your email for confirmation.' 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Waitlist error:', error)
    return Response.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
