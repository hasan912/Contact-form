import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import fs from 'fs/promises'
import path from 'path'

// Simple in-memory rate limiting
const rateLimitMap = new Map<string, number>()
const RATE_LIMIT_WINDOW = 60000 // 1 minute
const MAX_REQUESTS = 3 // Max 3 requests per minute

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // Rate limiting check
    const clientIp = request.headers.get('x-forwarded-for') || 'unknown'
    const now = Date.now()
    const lastRequest = rateLimitMap.get(clientIp)

    if (lastRequest && now - lastRequest < RATE_LIMIT_WINDOW) {
      const timeLeft = Math.ceil((RATE_LIMIT_WINDOW - (now - lastRequest)) / 1000)
      return NextResponse.json(
        { error: `Please wait ${timeLeft} seconds before submitting again.` },
        { status: 429 }
      )
    }

    // Update rate limit timestamp
    rateLimitMap.set(clientIp, now)

    // Clean up old entries (older than rate limit window)
    for (const [ip, timestamp] of rateLimitMap.entries()) {
      if (now - timestamp > RATE_LIMIT_WINDOW) {
        rateLimitMap.delete(ip)
      }
    }

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    // Create a test account (for development)
    // In production, use your actual SMTP credentials
    const testAccount = await nodemailer.createTestAccount()

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    })

    // For production, use this configuration instead:
    /*
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })
    */

    // Email content
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.CONTACT_EMAIL || 'your-email@example.com',
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 10px;">
          <div style="background: linear-gradient(to right, #3b82f6, #9333ea); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">New Contact Form Submission</h1>
          </div>
          
          <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
            <div style="margin-bottom: 20px;">
              <h2 style="color: #1f2937; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px;">Contact Details</h2>
              
              <p style="margin: 10px 0;">
                <strong style="color: #4b5563;">Name:</strong>
                <span style="color: #1f2937; margin-left: 10px;">${name}</span>
              </p>
              
              <p style="margin: 10px 0;">
                <strong style="color: #4b5563;">Email:</strong>
                <a href="mailto:${email}" style="color: #3b82f6; margin-left: 10px; text-decoration: none;">${email}</a>
              </p>
              
              ${phone ? `
                <p style="margin: 10px 0;">
                  <strong style="color: #4b5563;">Phone:</strong>
                  <span style="color: #1f2937; margin-left: 10px;">${phone}</span>
                </p>
              ` : ''}
              
              <p style="margin: 10px 0;">
                <strong style="color: #4b5563;">Subject:</strong>
                <span style="color: #1f2937; margin-left: 10px;">${subject}</span>
              </p>
            </div>
            
            <div style="margin-top: 25px;">
              <h2 style="color: #1f2937; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px;">Message</h2>
              <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6;">
                <p style="color: #1f2937; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
              </div>
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb; text-align: center;">
              <p style="color: #6b7280; font-size: 14px; margin: 0;">
                This email was sent from your contact form
              </p>
              <p style="color: #9ca3af; font-size: 12px; margin-top: 5px;">
                ${new Date().toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${name}
        Email: ${email}
        ${phone ? `Phone: ${phone}` : ''}
        Subject: ${subject}
        
        Message:
        ${message}
        
        ---
        Sent: ${new Date().toLocaleString()}
      `,
    }

    // Send email
    const info = await transporter.sendMail(mailOptions)

    console.log('Message sent: %s', info.messageId)
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info))

    // Store message in JSON file
    const messageData = {
      id: Date.now().toString(),
      name,
      email,
      phone: phone || '',
      subject,
      message,
      timestamp: new Date().toISOString(),
      ip: clientIp,
    }

    // Save to messages.json
    const messagesFilePath = path.join(process.cwd(), 'data', 'messages.json')
    
    try {
      // Ensure directory exists
      await fs.mkdir(path.dirname(messagesFilePath), { recursive: true })
      
      // Read existing messages
      let messages = []
      try {
        const fileContent = await fs.readFile(messagesFilePath, 'utf-8')
        messages = JSON.parse(fileContent)
      } catch (error) {
        // File doesn't exist or is empty, start with empty array
        messages = []
      }

      // Add new message
      messages.push(messageData)

      // Write back to file
      await fs.writeFile(messagesFilePath, JSON.stringify(messages, null, 2))
      
      console.log('Message saved to messages.json')
    } catch (fileError) {
      console.error('Error saving to file:', fileError)
      // Continue even if file save fails
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully!',
        // Include preview URL for development (remove in production)
        previewUrl: nodemailer.getTestMessageUrl(info),
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}
