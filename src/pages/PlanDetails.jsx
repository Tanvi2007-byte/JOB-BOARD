import React from "react";
import { useParams, Link } from "react-router-dom";

const planData = {
  basic: {
    name: "Basic",
    price: "₹499 / mo",
    features: ["Post up to 5 jobs", "Access to 50 resumes", "Basic Support"],
  },
  pro: {
    name: "Pro",
    price: "₹999 / mo",
    features: [
      "Post unlimited jobs",
      "Access to 500 resumes",
      "Featured Listings",
      "Priority Support",
    ],
  },
  enterprise: {
    name: "Enterprise",
    price: "₹1999 / mo",
    features: [
      "Unlimited job posts",
      "Unlimited resume access",
      "Dedicated Account Manager",
      "Advanced Analytics",
    ],
  },
};

export default function PlanDetails() {
  const { plan } = useParams();
  const selectedPlan = planData[plan];

  if (!selectedPlan) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-white bg-gradient-to-r from-indigo-900 via-blue-800 to-cyan-700">
        <h2 className="text-3xl font-bold">Plan Not Found</h2>
        <Link to="/pricing" className="mt-4 px-6 py-2 bg-cyan-500 rounded-lg">
          Back to Pricing
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gradient-to-r from-indigo-900 via-blue-800 to-cyan-700 p-6">
      <div className="bg-black bg-opacity-70 rounded-2xl p-10 shadow-xl w-full max-w-md">
        <h1 className="text-4xl font-bold mb-4">{selectedPlan.name} Plan</h1>
        <p className="text-2xl font-semibold mb-6">{selectedPlan.price}</p>
        <ul className="space-y-3 mb-6">
          {selectedPlan.features.map((feature, index) => (
            <li key={index} className="flex items-center space-x-2">
              <span className="text-green-400">✔</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <button className="px-6 py-3 w-full bg-cyan-500 text-lg font-bold rounded-lg hover:bg-cyan-600 transition">
          Apply Plan
        </button>
        <Link
          to="/pricing"
          className="block text-center mt-4 text-cyan-400 hover:underline"
        >
          Back to Pricing
        </Link>
      </div>
    </div>
  );
}
