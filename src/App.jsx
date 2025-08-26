import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Companies from "./pages/Companies";
import Talent from "./pages/Talent";
import Pricing from "./pages/Pricing";
import PlanDetails from "./pages/PlanDetails";
import Advice from "./pages/Advice";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import TalentDetails from "./pages/TalentDetails";
import Following from "./pages/Following";
import JobApplication from "./pages/JobApplication";
import { useAuth } from "./context/AuthContext";
import PostJob from "./pages/PostJob";

// Protected Route Wrapper
function Protected({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="center">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/talent" element={<Talent />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/plan/:plan" element={<PlanDetails />} />
        <Route path="/advice" element={<Advice />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/following" element={<Following/>} />
        <Route path="/apply" element={<JobApplication />} /> 
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/payment" element={<Payment/>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/success" element={<Success />} />
        <Route path="/talent/:id" element={<TalentDetails />} />
      
        {/* Protected Routes */}
        <Route
          path="/jobs"
          element={
            <Protected>
              <Jobs />
            </Protected>
          }
        />
        <Route
          path="/job/:id"
          element={
            <Protected>
              <JobDetails />
            </Protected>
          }
        />
        <Route
          path="/profile"
          element={
            <Protected>
              <Profile />
            </Protected>
          }
        />
        <Route
          path="/checkout"
          element={
            <Protected>
              <Checkout />
            </Protected>
          }
        />
        <Route
          path="/payment"
          element={
            <Protected>
              <Payment />
            </Protected>
          }
        />
        <Route
          path="/success"
          element={
            <Protected>
              <Success />
            </Protected>
          }
        />
        <Route
          path="/talent/:id"
          element={
            <Protected>
              <TalentDetails />
            </Protected>
          }
        />
        <Route
          path="/following"
          element={
            <Protected>
              <Following />
            </Protected>
          }
        />
        <Route
          path="/apply"
          element={
            <Protected>
              <JobApplication />
            </Protected>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
