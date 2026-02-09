"use client";

import { useState } from "react";

export default function DonatePage() {
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState<number | string>(100);
  const [customAmount, setCustomAmount] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("where-needed");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    dedication: "",
    anonymous: false,
    newsletter: true
  });

  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  const programs = [
    { 
      id: "where-needed", 
      name: "Where Most Needed", 
      description: "Give us flexibility to address urgent needs",
      icon: "🎯"
    },
    { 
      id: "clean-water", 
      name: "Clean Water Access", 
      description: "Provide wells and filtration systems",
      icon: "💧"
    },
    { 
      id: "education", 
      name: "Education Programs", 
      description: "Support schools and scholarships",
      icon: "📚"
    },
    { 
      id: "healthcare", 
      name: "Healthcare Initiatives", 
      description: "Fund medical clinics and supplies",
      icon: "❤️"
    },
    { 
      id: "livelihoods", 
      name: "Livelihood Training", 
      description: "Empower through skills and microloans",
      icon: "💼"
    },
    { 
      id: "emergency", 
      name: "Emergency Relief", 
      description: "Respond to crises and disasters",
      icon: "🆘"
    }
  ];

  const impactExamples = [
    { amount: 25, impact: "School supplies for 5 children for a semester" },
    { amount: 50, impact: "Clean water for a family for 3 months" },
    { amount: 100, impact: "Healthcare for 20 patients at a mobile clinic" },
    { amount: 250, impact: "Vocational training for 2 individuals" },
    { amount: 500, impact: "Education scholarship for one student for a year" },
    { amount: 1000, impact: "Small business microloan for an entrepreneur" },
    { amount: 2500, impact: "Well construction serving 150 people" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = amount === "custom" ? parseFloat(customAmount) : amount;
    console.log("Donation submitted:", { donationType, amount: finalAmount, selectedProgram, formData });
    alert(`Thank you for your ${donationType} donation of $${finalAmount}!`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const getCurrentImpact = () => {
    const currentAmount = amount === "custom" ? parseFloat(customAmount) || 0 : typeof amount === "number" ? amount : 0;
    const match = impactExamples.find(ex => ex.amount === currentAmount);
    if (match) return match.impact;
    
    const closest = impactExamples.reduce((prev, curr) => 
      Math.abs(curr.amount - currentAmount) < Math.abs(prev.amount - currentAmount) ? curr : prev
    );
    return closest.impact;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#ff6803] via-[#e55a00] to-[#cc4f00] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Your Gift Creates Change
          </h1>
          <p className="text-xl text-white/90">
            Every donation transforms lives and builds sustainable futures for communities in need.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Donation Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Donation Type */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Donation Type</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setDonationType("one-time")}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                      donationType === "one-time"
                        ? "border-[#ff6803] bg-orange-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="text-3xl mb-2">💝</div>
                    <div className="font-bold text-gray-900 mb-1">One-Time Gift</div>
                    <div className="text-sm text-gray-600">Make an immediate impact</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationType("monthly")}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 relative ${
                      donationType === "monthly"
                        ? "border-[#ff6803] bg-orange-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-[#ff6803] to-[#e55a00] text-white text-xs font-bold px-3 py-1 rounded-full">
                      2X IMPACT
                    </div>
                    <div className="text-3xl mb-2">🔄</div>
                    <div className="font-bold text-gray-900 mb-1">Monthly Giving</div>
                    <div className="text-sm text-gray-600">Sustainable support</div>
                  </button>
                </div>
              </div>

              {/* Amount Selection */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Amount</h2>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
                  {presetAmounts.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset)}
                      className={`p-4 rounded-lg border-2 font-bold transition-all duration-300 ${
                        amount === preset
                          ? "border-[#ff6803] bg-orange-50 text-[#ff6803]"
                          : "border-gray-200 text-gray-900 hover:border-gray-300"
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Or enter custom amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                      $
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={amount === "custom" ? customAmount : ""}
                      onChange={(e) => {
                        setAmount("custom");
                        setCustomAmount(e.target.value);
                      }}
                      onFocus={() => setAmount("custom")}
                      className="w-full pl-8 pr-4 py-4 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#ff6803] focus:border-transparent outline-none transition-all text-lg font-semibold"
                      placeholder="Custom amount"
                    />
                  </div>
                </div>

                {/* Impact Display */}
                {(amount !== "custom" || customAmount) && (
                  <div className="mt-6 p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border-2 border-orange-200">
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-[#ff6803] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <div>
                        <div className="font-semibold text-gray-900 mb-1">Your Impact:</div>
                        <div className="text-sm text-gray-700">{getCurrentImpact()}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Program Selection */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Designate Your Gift</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {programs.map((program) => (
                    <button
                      key={program.id}
                      type="button"
                      onClick={() => setSelectedProgram(program.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                        selectedProgram === program.id
                          ? "border-[#ff6803] bg-orange-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{program.icon}</div>
                        <div className="flex-1">
                          <div className="font-bold text-gray-900 mb-1">{program.name}</div>
                          <div className="text-xs text-gray-600">{program.description}</div>
                        </div>
                        {selectedProgram === program.id && (
                          <svg className="w-6 h-6 text-[#ff6803]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6803] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6803] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6803] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6803] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Dedication (Optional)
                    </label>
                    <textarea
                      name="dedication"
                      value={formData.dedication}
                      onChange={handleChange}
                      rows={3}
                      placeholder="In honor of / In memory of..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6803] focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="anonymous"
                        checked={formData.anonymous}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 text-[#ff6803] border-gray-300 rounded focus:ring-[#ff6803]"
                      />
                      <div>
                        <div className="font-semibold text-gray-900">Make my donation anonymous</div>
                        <div className="text-sm text-gray-600">Your name will not be publicly displayed</div>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="newsletter"
                        checked={formData.newsletter}
                        onChange={handleChange}
                        className="mt-1 w-5 h-5 text-[#ff6803] border-gray-300 rounded focus:ring-[#ff6803]"
                      />
                      <div>
                        <div className="font-semibold text-gray-900">Subscribe to our newsletter</div>
                        <div className="text-sm text-gray-600">Receive impact updates and stories</div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#ff6803] to-[#e55a00] text-white px-8 py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Complete Secure Donation
              </button>

              <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Secure SSL Encrypted Payment</span>
                <span className="text-gray-300">•</span>
                <span>100% Tax Deductible</span>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Summary Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Donation Summary</h3>
              <div className="space-y-3 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-semibold text-gray-900 capitalize">{donationType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-semibold text-gray-900">
                    ${amount === "custom" ? customAmount || "0" : amount}
                    {donationType === "monthly" && "/mo"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Program:</span>
                  <span className="font-semibold text-gray-900 text-right text-sm">
                    {programs.find(p => p.id === selectedProgram)?.name}
                  </span>
                </div>
              </div>
              <div className="pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-[#ff6803]">
                    ${amount === "custom" ? customAmount || "0" : amount}
                  </span>
                </div>
              </div>
            </div>

            {/* Why Give Card */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Why Your Gift Matters</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#ff6803] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>85% goes directly to programs</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#ff6803] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>100% tax-deductible</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#ff6803] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Transparent impact reporting</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#ff6803] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Cancel anytime (monthly)</span>
                </div>
              </div>
            </div>

            {/* Other Ways to Give */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Other Ways to Give</h3>
              <div className="space-y-3">
                <a href="/get-involved#stock" className="block p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors group">
                  <div className="font-semibold text-gray-900 group-hover:text-[#ff6803] transition-colors">Stock/Securities</div>
                  <div className="text-xs text-gray-600">Tax-efficient giving option</div>
                </a>
                <a href="/get-involved#daf" className="block p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors group">
                  <div className="font-semibold text-gray-900 group-hover:text-[#ff6803] transition-colors">Donor Advised Fund</div>
                  <div className="text-xs text-gray-600">Give from your DAF</div>
                </a>
                <a href="/get-involved#legacy" className="block p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors group">
                  <div className="font-semibold text-gray-900 group-hover:text-[#ff6803] transition-colors">Legacy Giving</div>
                  <div className="text-xs text-gray-600">Include us in your will</div>
                </a>
                <a href="/get-involved#corporate" className="block p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors group">
                  <div className="font-semibold text-gray-900 group-hover:text-[#ff6803] transition-colors">Corporate Matching</div>
                  <div className="text-xs text-gray-600">Double your impact</div>
                </a>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-800 text-white rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-3">Questions?</h3>
              <p className="text-sm text-gray-300 mb-4">Our team is here to help with your donation.</p>
              <div className="space-y-2 text-sm">
                <a href="mailto:donate@villagewell.org" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  donate@villagewell.org
                </a>
                <a href="tel:+18001234567" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +1 (800) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}