/* import { EmailTemplate } from '../../../components/email-template';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import type * as React from 'react';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST({message, subjectMessg}: { message: string, subjectMessg: string}) {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_EMAIL as string,
      to: [process.env.CONTACT_EMAIL as string],
      subject: subjectMessg,
      html: `<p>${message}</p>`

    });

    if (error instanceof Error) {
      return NextResponse.json({ error });
    }

    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error });
  }
} */