export default function Impact() {
  const overallStats = [
    {
      number: "10,000+",
      label: "Lives Transformed",
      description: "Individuals directly impacted by our programs",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      number: "50+",
      label: "Communities Served",
      description: "Across 25 countries worldwide",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      number: "$2M+",
      label: "Funds Distributed",
      description: "100% transparent allocation",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      number: "200+",
      label: "Active Volunteers",
      description: "Dedicated changemakers on the ground",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    }
  ];

  const programImpact = [
    {
      program: "Clean Water",
      icon: "💧",
      stats: [
        { metric: "Wells Built", value: "500+" },
        { metric: "People Served", value: "75,000+" },
        { metric: "Disease Reduction", value: "80%" },
        { metric: "Time Saved Daily", value: "3 hours" }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      program: "Education",
      icon: "📚",
      stats: [
        { metric: "Schools Built", value: "50+" },
        { metric: "Scholarships", value: "5,000+" },
        { metric: "Graduation Rate", value: "95%" },
        { metric: "Higher Ed Enrollment", value: "80%" }
      ],
      color: "from-purple-500 to-indigo-500"
    },
    {
      program: "Healthcare",
      icon: "❤️",
      stats: [
        { metric: "Patients Treated", value: "30,000+" },
        { metric: "Mobile Clinics", value: "15" },
        { metric: "Infant Mortality ↓", value: "60%" },
        { metric: "Maternal Health ↑", value: "45%" }
      ],
      color: "from-pink-500 to-rose-500"
    },
    {
      program: "Livelihoods",
      icon: "💼",
      stats: [
        { metric: "People Trained", value: "2,000+" },
        { metric: "Businesses Started", value: "500+" },
        { metric: "Income Increase", value: "200%" },
        { metric: "Employment Rate", value: "85%" }
      ],
      color: "from-green-500 to-emerald-500"
    }
  ];

  const successStories = [
    {
      name: "Amara's Story",
      location: "Kenya",
      program: "Clean Water",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
      story: "Before the well was built, I walked 6 kilometers every day to fetch water. Now, I have time to attend school and help my mother with her small business. The well changed everything for our village.",
      impact: "150 families now have clean water access",
      year: "2023"
    },
    {
      name: "Carlos's Journey",
      location: "Guatemala",
      program: "Livelihood Training",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
      story: "The vocational training program taught me carpentry skills. With a microloan, I started my own furniture business. Now I employ three people from my community and support my family comfortably.",
      impact: "Created 3 jobs, inspiring 10 others to start businesses",
      year: "2022"
    },
    {
      name: "Fatima's Achievement",
      location: "Bangladesh",
      program: "Education",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80",
      story: "Thanks to the scholarship, I'm studying medicine at university. I'm the first in my family to attend college. My dream is to return and serve my community as a doctor.",
      impact: "First university graduate in her village of 500 people",
      year: "2024"
    },
    {
      name: "David's Recovery",
      location: "Nigeria",
      program: "Healthcare",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
      story: "When my son fell ill, the mobile clinic saved his life. The health workers not only treated him but educated our entire community about preventive care and nutrition.",
      impact: "Clinic serves 2,000 people monthly",
      year: "2023"
    }
  ];

  const yearlyGrowth = [
    { year: "2020", beneficiaries: 3500, programs: 8, volunteers: 75 },
    { year: "2021", beneficiaries: 5200, programs: 12, volunteers: 110 },
    { year: "2022", beneficiaries: 7000, programs: 18, volunteers: 150 },
    { year: "2023", beneficiaries: 8500, programs: 24, volunteers: 180 },
    { year: "2024", beneficiaries: 10000, programs: 30, volunteers: 200 }
  ];

  const transparency = [
    { category: "Program Delivery", percentage: 85, amount: "$1.7M" },
    { category: "Administration", percentage: 10, amount: "$200K" },
    { category: "Fundraising", percentage: 5, amount: "$100K" }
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
            Real Change, Measurable Results
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Every number tells a story. Every statistic represents a life changed. See the tangible difference your support makes.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Overall Impact Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Impact at a <span className="text-[#ff6803]">Glance</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These numbers represent real people, real communities, and real transformation happening every day.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {overallStats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 text-center group hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-xl flex items-center justify-center text-white mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program-Specific Impact */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Impact by <span className="text-[#ff6803]">Program</span>
            </h2>
            <p className="text-lg text-gray-600">
              Each program creates unique, measurable outcomes in the communities we serve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {programImpact.map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-xl flex items-center justify-center text-3xl`}>
                    {program.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {program.program}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {program.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50 rounded-xl p-4 hover:bg-gradient-to-br hover:from-orange-50 hover:to-amber-50 transition-colors duration-300"
                    >
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600">
                        {stat.metric}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Over Time */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Growing Our <span className="text-[#ff6803]">Impact</span>
            </h2>
            <p className="text-lg text-gray-600">
              Year over year, we're reaching more people and creating deeper change.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-12">
            <div className="space-y-8">
              {yearlyGrowth.map((year, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {year.year}
                    </div>
                    
                    <div className="flex-1 grid md:grid-cols-3 gap-6">
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="text-sm text-gray-600 mb-1">Beneficiaries</div>
                        <div className="text-2xl font-bold text-gray-900">
                          {year.beneficiaries.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="text-sm text-gray-600 mb-1">Programs</div>
                        <div className="text-2xl font-bold text-gray-900">
                          {year.programs}
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="text-sm text-gray-600 mb-1">Volunteers</div>
                        <div className="text-2xl font-bold text-gray-900">
                          {year.volunteers}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {index < yearlyGrowth.length - 1 && (
                    <div className="absolute left-10 top-20 bottom-0 w-0.5 bg-gradient-to-b from-[#ff6803] to-transparent"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Stories of <span className="text-[#ff6803]">Transformation</span>
            </h2>
            <p className="text-lg text-gray-600">
              Behind every statistic is a human story of hope, resilience, and change.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between text-white">
                      <div>
                        <h3 className="text-2xl font-bold">{story.name}</h3>
                        <p className="text-sm text-white/90">{story.location}</p>
                      </div>
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">
                        {story.year}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="inline-block px-3 py-1 bg-orange-100 text-[#ff6803] rounded-full text-sm font-semibold mb-4">
                    {story.program}
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed mb-6 italic">
                    "{story.story}"
                  </p>

                  <div className="flex items-start gap-3 pt-6 border-t border-gray-100">
                    <svg className="w-6 h-6 text-[#ff6803] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Impact Created</div>
                      <div className="text-sm text-gray-600">{story.impact}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Transparency */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Financial <span className="text-[#ff6803]">Transparency</span>
            </h2>
            <p className="text-lg text-gray-600">
              We believe in complete transparency. Here's exactly how your donations are used.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-12">
            <div className="space-y-6">
              {transparency.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <div className="text-lg font-bold text-gray-900">
                        {item.category}
                      </div>
                      <div className="text-sm text-gray-600">
                        {item.amount}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-[#ff6803]">
                      {item.percentage}%
                    </div>
                  </div>
                  <div className="relative h-4 bg-white rounded-full overflow-hidden">
                    <div
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#ff6803] to-[#e55a00] rounded-full transition-all duration-1000"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-orange-200">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="w-5 h-5 text-[#ff6803]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Independently audited annually by certified public accountants</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#ff6803] to-[#e55a00] text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Be Part of Our Impact Story
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Your support creates the statistics. Your generosity writes the stories. Join us in transforming lives.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/donate"
              className="bg-white text-[#ff6803] px-8 py-4 rounded-lg font-semibold hover:bg-[#feebb8] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Make a Donation
            </a>
            <a
              href="/programs"
              className="border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#ff6803] transition-all duration-300"
            >
              Explore Programs
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}