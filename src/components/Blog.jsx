import React, { useState, useEffect } from 'react';

const mockBlog = [
  {
    id: 1,
    title: 'The Complete Guide to Your First Pull-Up',
    excerpt: 'Master the fundamentals and progressions needed to achieve your first pull-up in just 8-12 weeks.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
    category: 'Technique',
    date: 'Dec 20, 2025'
  },
  {
    id: 2,
    title: 'Handstand Training: From Beginner to Advanced',
    excerpt: 'Learn the step-by-step progression to master handstands and wall walks like a pro.',
    imageUrl: 'https://images.unsplash.com/photo-1570147088989-e3a8892f573d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    category: 'Skills',
    date: 'Dec 18, 2025'
  },
  {
    id: 3,
    title: 'Nutrition Tips for Calisthenics Athletes',
    excerpt: 'Discover the best foods and meal timing strategies to fuel your calisthenics training.',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
    category: 'Nutrition',
    date: 'Dec 15, 2025'
  }
];

export default function Blog() {
  const [blog, setBlog] = useState([]);

  useEffect(() => {
    setBlog(mockBlog);
  }, []);

  return (
    <section id="blog" className="py-16 section-bg">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">Latest from Our Blog</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 container-custom">
        {blog.map((post, index) => (
          <div 
            key={post.id}
            className="enhanced-card p-6 bg-white rounded-xl shadow-lg"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <img src={post.imageUrl} alt={post.title} className="rounded-lg mb-4 w-full h-48 object-cover" />
            <div className="blog-meta">
              <span className="blog-category text-primary">{post.category}</span>
              <span>{post.date}</span>
            </div>
            <h3 className="font-bold text-xl mt-2 mb-2">{post.title}</h3>
            <p className="text-gray-700 mb-4">{post.excerpt}</p>
            <a href="#" className="text-primary font-bold hover:underline">Read More →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
