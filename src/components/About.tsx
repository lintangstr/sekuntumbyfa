export function About() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: 'Fresh Flowers',
      description: 'We only use fresh, hand-picked flowers sourced directly from trusted gardens'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Crafted with Love',
      description: 'Every bouquet is made with care and artistic touch by our experienced florists'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'On-Time Delivery',
      description: 'Same day delivery for orders placed before 12pm, flexible scheduling available'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Satisfaction Guaranteed',
      description: 'We ensure your bouquet arrives in perfect condition or we will replace it'
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-pink-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&q=80"
                alt="Bouquet arrangement process"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#FDACAC]/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-pink-100 rounded-full -z-10" />
            
            {/* Stats card */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FDACAC]/10 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#FDACAC]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">500+</p>
                  <p className="text-sm text-gray-500">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div>
            <span className="inline-block px-4 py-1 bg-[#FDACAC]/10 text-[#FDACAC] text-sm font-semibold rounded-full mb-4">
              About Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              More Than Just
              <span className="text-[#FDACAC]"> Flowers</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              <strong className="text-gray-800">Sekuntum by FA</strong> was born from our love 
              for the beauty of flowers and our desire to help you express your feelings 
              in every special moment. Since 2020, we have helped hundreds of customers 
              convey love, gratitude, and best wishes through beautiful flower arrangements.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Every bouquet we create is not just a flower arrangement, but also 
              a meaningful work of art. We understand that every moment is unique, 
              which is why we also accept custom orders tailored to your wishes.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6">
              <div>
                <p className="text-3xl font-bold text-[#FDACAC]">4+</p>
                <p className="text-sm text-gray-500">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#FDACAC]">50+</p>
                <p className="text-sm text-gray-500">Bouquet Varieties</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#FDACAC]">98%</p>
                <p className="text-sm text-gray-500">Customer Satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-50"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#FDACAC]/10 to-pink-100 rounded-xl flex items-center justify-center text-[#FDACAC] mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
