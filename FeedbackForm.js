import React, { useState } from "react";
import { motion } from "framer-motion";

function FeedbackForm({ onAddFeedback }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !message) return alert("Please fill in all fields");

    onAddFeedback({ id: Date.now(), name, message });
    setName("");
    setMessage("");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="feedback-form"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <textarea
        placeholder="Enter your feedback"
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit">Submit Feedback</button>
    </motion.form>
  );
}

export default FeedbackForm;
