import React from 'react';

const resources = [
  {
    title: 'Course Slides (PDF)',
    description: 'Download the complete lecture slides for this module.',
    linkText: 'Download →',
    url: 'https://www.slideshare.net/slideshow/web-development-ppt-250270935/250270935',
  },
  {
    title: 'Source Code Repository',
    description: 'Access all source code used in lessons and assignments.',
    linkText: 'Visit →',
    url: 'https://github.com/example/learnhub-source-code',
  },
  {
    title: 'Project Demo Video',
    description: 'Watch walkthrough of the final project setup and deployment.',
    linkText: 'Watch →',
    url: 'https://youtu.be/F4zr1aMevB4?si=yxCjtrQe00IRbRaD',
  },
  {
    title: 'External Learning Resources',
    description: 'Recommended articles and tutorials for deeper learning.',
    linkText: 'Visit →',
    url: 'https://www.freecodecamp.org/news/frontend-development-resources/',
  },
];

export default function ResourcesSection() {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Resources</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {resources.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold text-blue-700 mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.description}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-medium hover:underline"
            >
              {item.linkText}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}