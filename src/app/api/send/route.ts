import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { ContactEmailTemplate } from '@/components/contact/email-template'
import { type ContactEmailTemplateProps } from '@/types'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const { firstName, lastName, email, message } =
    (await request.json()) as ContactEmailTemplateProps

  // Without an API key the form accepts the message but no email is
  // delivered. Set RESEND_API_KEY to enable delivery.
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return NextResponse.json({
      status: 200,
      body: { message: 'Email delivery is not configured' }
    })
  }

  try {
    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: 'khanraafay50@gmail.com',
      subject: 'Message from contact form',
      react: ContactEmailTemplate({
        firstName,
        lastName,
        email,
        message
      })
    })

    if (error) {
      return NextResponse.json({
        status: 500,
        body: { message: 'Error sending email' }
      })
    }

    return NextResponse.json({
      status: 200,
      body: { message: data }
    })
  } catch (error) {
    return NextResponse.json({
      status: 500,
      body: { message: error }
    })
  }
}
