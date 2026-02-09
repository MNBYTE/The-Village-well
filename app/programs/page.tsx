export default function Programs() {
  const programs = [
    {
      id: "clean-water",
      title: "Clean Water Access",
      tagline: "Every drop brings hope",
      description: "Access to clean water is a fundamental human right. We drill wells, install filtration systems, and train communities in water management to ensure sustainable access to safe drinking water.",
      image: "https://images.unsplash.com/photo-1541844053589-346841d0b34c?w=1200&q=80",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      stats: [
        { number: "500+", label: "Wells Built" },
        { number: "75K+", label: "People Served" },
        { number: "25", label: "Countries" }
      ],
      features: [
        "Well drilling and maintenance",
        "Water filtration systems",
        "Community training programs",
        "Water quality testing",
        "Sanitation education"
      ],
      impact: "Each well serves an average of 150 people, eliminating the need to walk miles for water and reducing waterborne diseases by 80%.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "education",
      title: "Education Programs",
      tagline: "Knowledge transforms futures",
      description: "Education is the key to breaking the cycle of poverty. We build schools, provide scholarships, supply learning materials, and train teachers to create lasting educational opportunities.",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=80",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      stats: [
        { number: "50+", label: "Schools Built" },
        { number: "5K+", label: "Scholarships" },
        { number: "200+", label: "Teachers Trained" }
      ],
      features: [
        "School construction and renovation",
        "Scholarship programs",
        "Teacher training initiatives",
        "Learning materials distribution",
        "Digital literacy programs"
      ],
      impact: "Our education programs have helped 95% of scholarship recipients complete their studies, with 80% going on to higher education or vocational training.",
      color: "from-purple-500 to-indigo-500"
    },
    {
      id: "healthcare",
      title: "Healthcare Initiatives",
      tagline: "Healing communities, saving lives",
      description: "Quality healthcare should be accessible to all. We operate mobile clinics, provide medical supplies, train community health workers, and promote preventive care in underserved areas.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      stats: [
        { number: "30K+", label: "Patients Treated" },
        { number: "15", label: "Mobile Clinics" },
        { number: "100+", label: "Health Workers" }
      ],
      features: [
        "Mobile medical clinics",
        "Maternal health programs",
        "Vaccination campaigns",
        "Medical supply distribution",
        "Health education workshops"
      ],
      impact: "Our healthcare programs have reduced infant mortality by 60% and maternal complications by 45% in the communities we serve.",
      color: "from-pink-500 to-rose-500"
    },
    {
      id: "livelihood",
      title: "Livelihood Training",
      tagline: "Skills for sustainable futures",
      description: "We empower individuals with vocational skills, entrepreneurship training, and access to microfinance, enabling them to create sustainable livelihoods and support their families.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      stats: [
        { number: "2K+", label: "People Trained" },
        { number: "500+", label: "Businesses Started" },
        { number: "$1M+", label: "Microloans Issued" }
      ],
      features: [
        "Vocational skills training",
        "Entrepreneurship workshops",
        "Microfinance access",
        "Business mentorship",
        "Market linkage support"
      ],
      impact: "85% of program graduates start their own businesses or secure employment, with average income increases of 200% within the first year.",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: "agriculture",
      title: "Sustainable Agriculture",
      tagline: "Growing food, growing futures",
      description: "We introduce sustainable farming techniques, provide seeds and tools, and connect farmers to markets, improving food security and creating economic opportunities in rural communities.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=80",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      stats: [
        { number: "1K+", label: "Farmers Trained" },
        { number: "300%", label: "Yield Increase" },
        { number: "40", label: "Cooperatives Formed" }
      ],
      features: [
        "Modern farming techniques",
        "Irrigation system installation",
        "Seeds and tools distribution",
        "Farmer cooperative formation",
        "Market access programs"
      ],
      impact: "Farmers using our sustainable techniques report 300% yield increases while reducing water usage by 40% and chemical inputs by 60%.",
      color: "from-amber-500 to-orange-500"
    },
    {
      id: "environment",
      title: "Environmental Conservation",
      tagline: "Protecting our planet, securing futures",
      description: "We implement tree planting initiatives, promote renewable energy, and train communities in environmental conservation to combat climate change and protect natural resources.",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=80",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      stats: [
        { number: "100K+", label: "Trees Planted" },
        { number: "50+", label: "Solar Systems" },
        { number: "20", label: "Communities" }
      ],
      features: [
        "Reforestation programs",
        "Solar energy installation",
        "Climate resilience training",
        "Waste management systems",
        "Conservation education"
      ],
      impact: "Our environmental programs have planted over 100,000 trees, offsetting 5,000 tons of CO2 annually and providing sustainable fuel sources for communities.",
      color: "from-teal-500 to-green-600"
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
            Transforming Lives Through Action
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Each program is designed to create sustainable, long-term impact by addressing root causes and empowering communities to thrive.
          </p>
        </div>

        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-32">
            {programs.map((program, index) => (
              <div key={program.id} id={program.id}>
                {/* Program Header */}
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image Side */}
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-br ${program.color} rounded-3xl transform ${index % 2 === 0 ? 'rotate-3' : '-rotate-3'} group-hover:rotate-6 transition-transform duration-500 opacity-20`}></div>
                      <img
                        src={program.image}
                        alt={program.title}
                        className={`relative rounded-3xl shadow-2xl w-full h-[500px] object-cover transform ${index % 2 === 0 ? '-rotate-2' : 'rotate-2'} group-hover:${index % 2 === 0 ? '-rotate-3' : 'rotate-3'} transition-transform duration-500`}
                      />
                      
                      {/* Floating Icon Badge */}
                      <div className={`absolute -top-6 ${index % 2 === 0 ? '-right-6' : '-left-6'} w-20 h-20 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center text-white shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}>
                        {program.icon}
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className={`inline-block px-4 py-2 bg-gradient-to-r ${program.color} text-white rounded-full text-sm font-semibold mb-4`}>
                      {program.tagline}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                      {program.title}
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                      {program.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {program.stats.map((stat, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-3xl font-bold text-gray-900 mb-1">
                            {stat.number}
                          </div>
                          <div className="text-sm text-gray-600">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <a
                      href="/get-involved"
                      className={`inline-flex items-center gap-2 bg-gradient-to-r ${program.color} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300`}
                    >
                      Support This Program
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Program Details */}
                <div className="grid md:grid-cols-2 gap-8 mt-12">
                  {/* Features */}
                  <div className="bg-gray-50 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${program.color} rounded-lg flex items-center justify-center`}>
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      What We Do
                    </h3>
                    <ul className="space-y-3">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg className={`w-6 h-6 flex-shrink-0 mt-0.5 bg-gradient-to-br ${program.color} bg-clip-text text-transparent`} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Impact */}
                  <div className={`bg-gradient-to-br ${program.color} rounded-2xl p-8 text-white`}>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      Our Impact
                    </h3>
                    <p className="text-lg text-white/95 leading-relaxed">
                      {program.impact}
                    </p>
                    <div className="mt-6 pt-6 border-t border-white/20">
                      <a href="/impact" className="text-white font-semibold hover:text-white/80 transition-colors inline-flex items-center gap-2">
                        View Full Impact Report
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-full mb-8">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose a Program to Support
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
            Your contribution to any of our programs creates lasting change. Every donation directly supports communities in need.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/donate"
              className="bg-gradient-to-r from-[#ff6803] to-[#e55a00] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              Make a Donation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/get-involved"
              className="border-2 border-[#ff6803] text-[#ff6803] px-8 py-4 rounded-lg font-semibold hover:bg-[#ff6803] hover:text-white transition-all duration-300"
            >
              Volunteer With Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}