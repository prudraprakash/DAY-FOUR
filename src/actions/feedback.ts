"use server";

export type Feedback = {
  name: string;
  message: string;
  rating: number;
};

let feedbackStore: Feedback[] = [];

export async function submitFeedback(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const message = formData.get("message") as string;
  const rating = Number(formData.get("rating"));

  if (!name || !message || !rating) {
    return {
      success: false,
      message: "All fields are required!",
      data: feedbackStore,
    };
  }

  const newFeedback = { name, message, rating };
  feedbackStore.push(newFeedback);

  return {
    success: true,
    message: "Feedback submitted successfully!",
    data: feedbackStore,
  };
}