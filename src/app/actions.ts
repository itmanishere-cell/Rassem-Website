// NOTE: This file should be placed at `src/app/actions.ts`
'use server';

// This is a server action that can be called from client components.
// It simulates submitting a form to a backend.

export async function submitInquiry(
  prevState: any,
  formData: FormData
) {
  // Simulate network delay to show pending UI
  await new Promise(resolve => setTimeout(resolve, 1500));

  const name = formData.get('name');
  const email = formData.get('email');
  
  console.log("Received inquiry:");
  for (let [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);
  }

  // Basic validation
  if (!name || !email) {
    return { success: false, message: "Name and Email are required." };
  }

  // In a real application, you would now:
  // 1. Validate the data more thoroughly (e.g., with Zod)
  // 2. Send an email notification
  // 3. Save the inquiry to a database

  // For this demo, we'll just return a success message.
  return { success: true, message: 'Your inquiry has been submitted successfully!' };
}
