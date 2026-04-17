import { useState } from "react";

export default function FeedbackForm({ setFeedbacks }: any) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault(); // 🔥 IMPORTANT (prevents redirect)

    if (!name || !message || !rating) {
      setStatus("All fields are required!");
      return;
    }

    const newFeedback = {
      name,
      message,
      rating,
    };

    setFeedbacks((prev: any) => [...prev, newFeedback]);

    setStatus("Feedback submitted successfully!");

    // reset form
    setName("");
    setMessage("");
    setRating("");
  };

  return (
    <div className="form-container">
      <h2>💬 Give Your Feedback</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
        />

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your Feedback"
        />

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">Select Rating</option>
          <option value="1">1 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="5">5 ⭐</option>
        </select>

        <button type="submit">Submit Feedback</button>
      </form>

      <p className={status.includes("success") ? "success" : "error"}>
        {status}
      </p>
    </div>
  );
}