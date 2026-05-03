"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Button from "@/components/Button";
import FooterTop from "@/components/ui/FooterTop";

export default function SubscriptionsPage() {
  const { user } = useAuth();
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleNewsletterSubscribe = async () => {
    setIsSubscribing(true);
    try {
      // Add newsletter subscription logic here
      setTimeout(() => {
        setIsSubscribing(false);
        alert("Successfully subscribed to newsletter!");
      }, 1000);
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      setIsSubscribing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Subscriptions</h1>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <div className="text-center py-8">
            <p className="text-gray-600 text-lg mb-4">
              You don't have any active subscriptions.
            </p>
            <p className="text-gray-500">
              You can subscribe to updates for vendors, products, or specific vendor-product combinations.
            </p>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Newsletter Subscription</h2>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-800">Stay Updated</h3>
            
            <Button
              type="secondary"
              text={isSubscribing ? "Subscribing..." : "Subscribe to Newsletter"}
              onClick={handleNewsletterSubscribe}
              disabled={isSubscribing}
            />
          </div>
        </div>
      </div>
        <div className="mt-3">
          <FooterTop/>
        </div>
    </div>
  );
} 