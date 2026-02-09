export default function GetInvolved() {
  const volunteerOpportunities = [
    {
      title: "Field Volunteer",
      location: "On-site (Various Countries)",
      duration: "3-12 months",
      description: "Work directly with communities on water, education, or healthcare projects. Immersive experience making hands-on impact.",
      requirements: [
        "Minimum 3-month commitment",
        "Relevant skills or experience",
        "Flexibility and cultural sensitivity",
        "Physical fitness for field work"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Virtual Volunteer",
      location: "Remote",
      duration: "Flexible",
      description: "Contribute your professional skills remotely in areas like marketing, design, data analysis, or content creation.",
      requirements: [
        "5-10 hours per week",
        "Professional expertise in relevant field",
        "Reliable internet connection",
        "Self-motivated and organized"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Community Ambassador",
      location: "Your City",
      duration: "Ongoing",
      description: "Raise awareness and organize fundraising events in your local community. Be our voice and advocate.",
      requirements: [
        "Passion for our mission",
        "Event planning skills helpful",
        "Social media savvy",
        "Community connections"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Skills-Based Mentor",
      location: "Remote/Hybrid",
      duration: "6 months+",
      description: "Mentor program participants in vocational skills, entrepreneurship, or professional development.",
      requirements: [
        "Professional expertise to share",
        "2-4 hours per month",
        "Patience and teaching ability",
        "Long-term commitment"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      color: "from-green-500 to-emerald-500"
    }
  ];

  const donationOptions = [
    {
      title: "One-Time Gift",
      description: "Make an immediate impact with a single donation to support our most urgent needs.",
      features: [
        "Flexible amount",
        "Tax-deductible",
        "Immediate impact",
        "Choose specific program"
      ],
      icon: "💝",
      cta: "Donate Now"
    },
    {
      title: "Monthly Giving",
      description: "Join our Sustainer Circle with recurring donations that provide consistent support year-round.",
      features: [
        "Sustainable impact",
        "Easy management",
        "Exclusive updates",
        "Community membership"
      ],
      icon: "🔄",
      cta: "Become a Sustainer"
    },
    {
      title: "Legacy Giving",
      description: "Create lasting change by including us in your estate planning or making a planned gift.",
      features: [
        "Tax benefits",
        "Professional guidance",
        "Enduring legacy",
        "Recognition options"
      ],
      icon: "🌟",
      cta: "Learn More"
    },
    {
      title: "Corporate Partnership",
      description: "Partner with us through employee giving programs, matching gifts, or cause marketing initiatives.",
      features: [
        "Employee engagement",
        "Brand alignment",
        "Custom programs",
        "Impact reporting"
      ],
      icon: "🤝",
      cta: "Partner With Us"
    }
  ];

  const fundraisingIdeas = [
    {
      title: "Birthday Fundraiser",
      description: "Celebrate your special day by asking friends to donate instead of gifts.",
      effort: "Easy"
    },
    {
      title: "Community Event",
      description: "Organize a local event like a run, concert, or auction to raise funds.",
      effort: "Medium"
    },
    {
      title: "Workplace Campaign",
      description: "Start a giving campaign at your office with matching from your employer.",
      effort: "Medium"
    },
    {
      title: "Social Media Challenge",
      description: "Create a viral challenge that encourages donations from your network.",
      effort: "Easy"
    }
  ];

  const partnerBenefits = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Impact Reports",
      description: "Regular updates on how your contribution is making a difference"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Community Access",
      description: "Join our network of changemakers and attend exclusive events"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Stories & Insights",
      description: "Behind-the-scenes access to stories of transformation"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      title: "Recognition",
      description: "Public acknowledgment of your support (optional)"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#ff6803] via-[#e55a00] to-[#cc4f00] text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Be the Change You Want to See
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            There are countless ways to make a difference. Whether through time, treasure, or talent—your contribution matters.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Quick Impact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Your Impact <span className="text-[#ff6803]">Starts Here</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              See the tangible difference your support makes in real communities.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { amount: "$50", impact: "Provides school supplies for 5 children" },
              { amount: "$150", impact: "Feeds a family for one month" },
              { amount: "$500", impact: "Trains a community health worker" },
              { amount: "$2,500", impact: "Builds a well for 150 people" }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 text-center hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl font-bold text-[#ff6803] mb-3">
                  {item.amount}
                </div>
                <div className="text-sm text-gray-700 leading-relaxed">
                  {item.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Volunteer <span className="text-[#ff6803]">Opportunities</span>
            </h2>
            <p className="text-lg text-gray-600">
              Share your time, skills, and passion to create lasting impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {volunteerOpportunities.map((opportunity, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`h-2 bg-gradient-to-r ${opportunity.color}`}></div>
                
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${opportunity.color} rounded-xl flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                      {opportunity.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {opportunity.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {opportunity.location}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {opportunity.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {opportunity.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Requirements:</h4>
                    <ul className="space-y-2">
                      {opportunity.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <svg className="w-5 h-5 text-[#ff6803] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className={`w-full bg-gradient-to-r ${opportunity.color} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300`}>
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Options */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ways to <span className="text-[#ff6803]">Give</span>
            </h2>
            <p className="text-lg text-gray-600">
              Choose the giving option that works best for you and your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {donationOptions.map((option, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                <div className="text-5xl mb-4">{option.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {option.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-[#ff6803]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-gradient-to-r from-[#ff6803] to-[#e55a00] text-white px-4 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  {option.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fundraising Ideas */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Start Your Own <span className="text-[#ff6803]">Fundraiser</span>
            </h2>
            <p className="text-lg text-gray-600">
              Amplify your impact by rallying your network around our cause.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fundraisingIdeas.map((idea, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    {idea.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    idea.effort === 'Easy' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {idea.effort}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  {idea.description}
                </p>
                <button className="text-[#ff6803] font-semibold text-sm hover:underline">
                  Get Started →
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-[#ff6803] to-[#e55a00] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
              Create Your Fundraising Page
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Partner Benefits */}
      <section className="py-24 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Partner <span className="text-[#ff6803]">Benefits</span>
            </h2>
            <p className="text-lg text-gray-600">
              When you join our community, you gain more than the satisfaction of giving back.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerBenefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#ff6803] to-[#e55a00] text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Whatever way you choose to get involved, you'll be part of a global movement creating real, lasting change.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/donate"
              className="bg-white text-[#ff6803] px-8 py-4 rounded-lg font-semibold hover:bg-[#feebb8] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Donate Now
            </a>
            <a
              href="/contact"
              className="border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#ff6803] transition-all duration-300"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20 text-sm text-white/80">
            Questions about getting involved? Email us at{" "}
            <a href="mailto:volunteer@villagewell.org" className="text-white font-semibold hover:text-[#feebb8]">
              volunteer@villagewell.org
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}