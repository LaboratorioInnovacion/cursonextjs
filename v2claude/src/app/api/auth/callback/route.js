import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { prisma } from '@/lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type');

  if (token_hash && type) {
    const { data, error } = await supabase.auth.verifyOtp({
      token_hash,
      type,
    });

    if (!error && data.user) {
      await prisma.user.upsert({
        where: { email: data.user.email },
        update: {},
        create: { email: data.user.email },
      });

      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.redirect(new URL('/error', request.url));
}
// import { createClient } from '@supabase/supabase-js';
// import { NextRequest, NextResponse } from 'next/server';

// const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL,
//   process.env.SUPABASE_SERVICE_ROLE_KEY
// );

// export async function GET(request) {
//   const { searchParams } = new URL(request.url);
//   const code = searchParams.get('code');

//   if (code) {
//     const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    
//     if (error) {
//       console.error('Error exchanging code for session:', error);
//       return NextResponse.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/login?error=auth_failed`);
//     }

//     if (data.session) {
//       // Redirect to home page on successful authentication
//       return NextResponse.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/`);
//     }
//   }

//   // Redirect to login if no code or authentication failed
//   return NextResponse.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/login`);
// }