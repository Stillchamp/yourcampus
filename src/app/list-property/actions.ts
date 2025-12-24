'use server';

import { z } from 'zod';

const FormSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().int().positive('Price must be a positive number.'),
  location: z.string().min(1, 'Location is required.'),
  type: z.enum(['self-contain', 'single room', 'shared']),
  rooms: z.coerce.number().int().positive('Number of rooms must be a positive number.'),
});

export type FormState = {
    message: string;
    errors?: {
        title?: string[];
        description?: string[];
        price?: string[];
        location?: string[];
        type?: string[];
        rooms?: string[];
    };
};

export async function listProperty(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    price: formData.get('price'),
    location: formData.get('location'),
    type: formData.get('type'),
    rooms: formData.get('rooms'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please fill out all fields correctly.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // In a real app, you would save this data to a database.
  // For now, we'll just simulate success.
  console.log('New Property Submitted:', validatedFields.data);

  return { message: 'Your property has been successfully listed!' };
}
