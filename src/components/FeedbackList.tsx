export default function FeedbackList({ feedbacks }: any) {
  return (
    <div className="list-container">
      <h2>📋 User Feedback</h2>

      {feedbacks.length === 0 ? (
        <p className="empty">No feedback yet.</p>
      ) : (
        feedbacks.map((fb: any, index: number) => (
          <div key={index} className="card">
            <h4>Name : {fb.name}</h4>
            <p>Feedback : {fb.message}</p>
            <span>Rating : {fb.rating} ⭐</span>
          </div>
        ))
      )}
    </div>
  );
}