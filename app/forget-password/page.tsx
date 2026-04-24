import React from 'react';
import ForgetPasswordClient from './_components/ForgetPasswordClient';
import Link from 'next/link';

export const metadata = {
  title: 'Forgot Password - FreshCart',
};

export default function ForgetPasswordPage() {
  return (
    <main className="bg-[#fcfcfc] py-4 md:py-10 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 lg:px-12 max-w-5xl">
        <ForgetPasswordClient />
      </div>
    </main>
  );
}
