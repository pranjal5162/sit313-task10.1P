import { useState } from "react";
import "./news.css";
function News() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          subject: "Welcome to our Daily Insider Newsletter",
          text: "Hello, welcome new subscriber!",
        }),
      });
      const text = await res.text();
      setMessage(text);
      setEmail(""); // Clear input on success
    } catch (err) {
      setMessage("Failed to send email.");
    }
  };

  return (
    <div className="newsletter">
      <h3 className="head">SIGN UP FOR OUR DAILY INSIDER</h3>
      <form onSubmit={handleSubmit}>
        <input className="input"
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Subscribe</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default News;
