import React from 'react';
import { BLOGS_DATA } from '../data/content';
import { ExternalLink } from 'lucide-react';
import './Blog.css';

const Blog = () => {
  return (
    <section id="blog" className="blog-section">
      <h2 className="section-title">Security Write-ups</h2>
      
      <div className="blog-list">
        {BLOGS_DATA.map((blog) => (
          <a href={blog.link} key={blog.id} className="blog-item">
            <div className="blog-content">
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-preview">{blog.preview}</p>
            </div>
            <div className="blog-action">
              <span>Read Post</span>
              <ExternalLink size={18} className="action-icon" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Blog;
