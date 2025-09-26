import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Updated import
import FeedbackForm from "./FeedbackForm";
import FeedbackList from "./FeedbackList";
import LoginPage from "./LoginPage";
import "./App.css";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [userRole, setUserRole] = useState(null); // Track user role (Manager/Employee)

  const addFeedback = (feedback) => {
    setFeedbacks([...feedbacks, feedback]);
  };

  return (
    <Router>
      <div className="App">
        <h1>✨ Feedback Management System ✨</h1>
        
        <Routes> {/* Use Routes instead of Switch */}
          <Route path="/login" element={<LoginPage setUserRole={setUserRole} />} />
          <Route
            path="/dashboard"
            element={
              userRole ? (
                <>
                  <h2>Welcome, {userRole}!</h2>
                  <FeedbackForm onAddFeedback={addFeedback} />
                  <FeedbackList feedbacks={feedbacks} />
                </>
              ) : (
                <p>Please login first!</p>
              )
            }
          />
          <Route path="/" element={<div><p>Please <a href="/login">Login</a> to access the dashboard.</p></div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
