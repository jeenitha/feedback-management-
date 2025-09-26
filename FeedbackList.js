import React from "react";
import { motion, AnimatePresence } from "framer-motion";

function FeedbackList({ feedbacks }) {
  return (
    <div className="feedback-list">
      <h2>💬 All Feedbacks</h2>
      {feedbacks.length === 0 ? (
        <p style={{ color: "#eee" }}>No feedback yet. Be the first to share! 🎉</p>
      ) : (
        <AnimatePresence>
          {feedbacks.map((fb) => (
            <motion.div
              key={fb.id}
              className="feedback-item"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
            >
              <h4>{fb.name}</h4>
              <p>{fb.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}

export default FeedbackList;
