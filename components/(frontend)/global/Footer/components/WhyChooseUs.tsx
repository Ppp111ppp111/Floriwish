"use client";

// icons
import { Shield, Gift, Headphones } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Main Title */}
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Why Choose Us
        </h2>
        
        {/* Subtitle */}
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Experience premium service with complete peace of mind
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Trusted Business Card */}
          <div className="bg-green-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Trusted Business
            </h3>
            <p className="text-gray-600">
              100% Secure Payments with Bank-Grade Encryption
            </p>
          </div>

          {/* Swift Gift Delivery Card */}
          <div className="bg-pink-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center">
                <Gift className="w-8 h-8 text-pink-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Swift Gift Delivery
            </h3>
            <p className="text-gray-600">
              Delivering Smiles & Gifts Across India
            </p>
          </div>

          {/* Dedicated Support Card */}
          <div className="bg-purple-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Headphones className="w-8 h-8 text-purple-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Dedicated Support
            </h3>
            <p className="text-gray-600">
              Get Expert Assistance - Talk to Us Now →
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
