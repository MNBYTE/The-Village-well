export default function Mission() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-white to-orange-50/50">
      {/* Decorative blob shapes */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative group order-2 md:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80"
              alt="Community gathering"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover transform -rotate-2 group-hover:-rotate-3 transition-transform duration-500"
            />
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#ff6803] to-[#e55a00] rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Years of Impact</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 md:order-2">
            {/* <div className="inline-block px-4 py-2 bg-orange-100 text-[#ff6803] rounded-full text-sm font-semibold mb-6">
              Our Mission
            </div> */}
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Building a Future Where{" "}
              <span className="text-[#ff6803] relative">
                Everyone Thrives
                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                  <path d="M0 4C50 4 50 2 100 2C150 2 150 6 200 6" stroke="#feebb8" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are dedicated to alleviating poverty and hunger through community-based programs that foster self-reliance and sustainable growth.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every person deserves a chance to thrive, and together, we can build a future where no one is left behind.
            </p>
            
            {/* Key values */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#ff6803]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Sustainable</div>
                  <div className="text-sm text-gray-600">Long-term solutions</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#ff6803]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Community</div>
                  <div className="text-sm text-gray-600">Locally driven</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}