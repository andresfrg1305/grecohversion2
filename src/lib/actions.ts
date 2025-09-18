'use server';

import { redirect } from 'next/navigation';

// In a real app, this would involve session management (e.g., cookies, JWT)
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // Mock authentication logic
    if (email === 'admin@grecoph.com' && password === 'admin123') {
      redirect('/admin');
    } 
    
    if (email === 'residente1@grecoph.com' && password === 'residente123') {
      redirect('/resident');
    }

    return 'Credenciales incorrectas. Por favor, intente de nuevo.';
  } catch (error) {
    if ((error as Error).message.includes('NEXT_REDIRECT')) {
        throw error;
    }
    console.error('Authentication error:', error);
    return 'Ocurrió un error inesperado. Por favor, intente más tarde.';
  }
}
