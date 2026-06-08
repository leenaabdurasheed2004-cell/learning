import React from 'react';

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-800">
      {/* Hero Section */}
<section className="bg-blue-50 pt-28 pb-16 px-6 text-center">
          <h1 className="text-4xl font-bold text-blue-700 mb-4">About LearnHub</h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          LearnHub is your gateway to modern education. We empower learners with curated resources, hands-on projects, and expert guidance.
        </p>
      </section>

      {/* Mission Section */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700">
            We believe education should be accessible, engaging, and practical. Our platform blends theory with real-world application to help learners thrive in tech, design, and beyond.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-10">Why Choose LearnHub?</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Expert-Led Courses', desc: 'Learn from industry professionals with real-world experience.' },
              { title: 'Project-Based Learning', desc: 'Build practical skills through hands-on assignments.' },
              { title: 'Flexible Access', desc: 'Study anytime, anywhere, on any device.' },
              { title: 'Community Support', desc: 'Join a vibrant community of learners and mentors.' },
              { title: 'Career-Focused', desc: 'Get guidance on portfolios, interviews, and job readiness.' },
              { title: 'Free & Premium Options', desc: 'Choose what fits your goals and budget.' },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                <h3 className="text-lg font-bold text-blue-600 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-6">Meet the Team</h2>
          <p className="text-gray-700 mb-8">
            Our team is made up of educators, developers, and designers passionate about transforming online learning.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {['Aisha Khan', 'Ravi Patel', 'Emily Chen'].map((name, i) => (
              <div key={i} className="w-40 text-center">
                <div className="w-24 h-24 mx-auto bg-blue-100 rounded-full mb-2"></div>
                <p className="font-medium">{name}</p>
                <p className="text-sm text-gray-500">Co-Founder</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}