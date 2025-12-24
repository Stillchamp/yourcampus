'use server';

import { roommateMatch, type RoommateMatchInput, type RoommateMatchOutput } from '@/ai/flows/roommate-matching';
import { z } from 'zod';

const FormSchema = z.object({
  budget: z.string().min(1, 'Budget is required.'),
  lifestyle: z.string().min(1, 'Lifestyle is required.'),
  preferences: z.string().min(1, 'Please describe your preferences.'),
  gender: z.string().min(1, 'Gender is required.'),
  location: z.string().min(1, 'Location is required.'),
});

export type FormState = {
    message: string;
    matches?: RoommateMatchOutput['matches'];
    errors?: {
        budget?: string[];
        lifestyle?: string[];
        preferences?: string[];
        gender?: string[];
        location?: string[];
    };
};


export async function findRoommates(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    budget: formData.get('budget'),
    lifestyle: formData.get('lifestyle'),
    preferences: formData.get('preferences'),
    gender: formData.get('gender'),
    location: formData.get('location'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please fill out all fields correctly.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: RoommateMatchInput = validatedFields.data;
    const result = await roommateMatch(input);
    
    if (result.matches && result.matches.length > 0) {
        return { message: 'Success! Here are your top matches.', matches: result.matches };
    } else {
        return { message: 'We couldn\'t find any matches based on your criteria. Try adjusting your preferences.' };
    }
  } catch (error) {
    console.error('Roommate matching AI error:', error);
    return { message: 'An unexpected error occurred while searching for roommates. Please try again later.' };
  }
}
