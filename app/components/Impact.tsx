export default function Impact() {
  const stats = [
    {
      number: "10,000+",
      label: "Lives Impacted",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      number: "200+",
      label: "Active Volunteers",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      number: "50+",
      label: "Communities Served",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      number: "$2M+",
      label: "Funds Distributed",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  const testimonials = [
    {
      quote: "This organization brought clean water to our village. Now our children don't have to walk miles every day and can focus on their education.",
      author: "Amara K.",
      role: "Community Leader, Kenya",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80"
    },
    {
      quote: "The vocational training program gave me the skills to start my own business. I can now provide for my family and employ others in my community.",
      author: "Carlos M.",
      role: "Program Graduate, Guatemala",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
    },
    {
      quote: "Thanks to the scholarship program, I'm the first person in my family to attend university. I'm studying to become a doctor to serve my community.",
      author: "Fatima R.",
      role: "Scholarship Recipient, Bangladesh",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* <div className="inline-block px-4 py-2 bg-orange-100 text-[#ff6803] rounded-full text-sm font-semibold mb-6">
            Our Impact
          </div> */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Measuring Success in{" "}
            <span className="text-[#ff6803]">Changed Lives</span>
          </h2>
          <p className="text-lg text-gray-600">
            Every number represents a life transformed, a family empowered, and a community strengthened.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 text-center group hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-xl flex items-center justify-center text-white mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-sm font-medium text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 relative group hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8 w-10 h-10 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed italic mt-4">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-200"
                />
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Timeline or Progress Indicator */}
        <div className="mt-20 bg-gradient-to-r from-orange-50 to-amber-50 rounded-3xl p-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Our Journey of Impact
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to transforming thousands of lives across the globe
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#ff6803] to-[#e55a00] transform -translate-y-1/2 hidden md:block"></div>
            
            {/* Timeline Points */}
            <div className="grid md:grid-cols-4 gap-8 relative">
              {[
                { year: "2019", event: "Founded", detail: "Started with a vision" },
                { year: "2015", event: "1000+ Lives", detail: "Reached milestone" },
                { year: "2020", event: "50 Communities", detail: "Expanded globally" },
                { year: "2024", event: "10,000+ Lives", detail: "Continuing growth" }
              ].map((milestone, index) => (
                <div key={index} className="text-center relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-lg relative z-10">
                    {milestone.year.slice(-2)}
                  </div>
                  <div className="font-bold text-gray-900 mb-1">{milestone.event}</div>
                  <div className="text-sm text-gray-600">{milestone.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}