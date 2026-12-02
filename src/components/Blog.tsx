import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar, ArrowRight } from 'lucide-react';

interface BlogPost {
  title: string;
  excerpt: string;
  link: string;
  date: string;
}

interface BlogProps {
  blogs: BlogPost[];
}

const BlogCard: React.FC<{ blog: BlogPost; index: number }> = ({ blog, index }) => {
  return (
    <motion.article
      className="group relative"
      initial={{ opacity: 0, rotateY: -15 }}
      whileInView={{ opacity: 1, rotateY: 0 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      whileHover={{ rotateY: 5, scale: 1.02 }}
      style={{ perspective: '1000px' }}
    >
      <div className="relative backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-500 h-full">
        {/* 3D flip effect background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          initial={false}
        />
        
        <div className="relative z-10 h-full flex flex-col">
          {/* Date */}
          <motion.div
            className="flex items-center gap-2 text-sm text-gray-400 mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 + 0.2, duration: 0.6 }}
          >
            <Calendar size={16} />
            {new Date(blog.date).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </motion.div>

          {/* Title */}
          <motion.h3
            className="text-xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 + 0.3, duration: 0.6 }}
          >
            {blog.title}
          </motion.h3>

          {/* Excerpt */}
          <motion.p
            className="text-gray-300 leading-relaxed flex-grow mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
          >
            {blog.excerpt}
          </motion.p>

          {/* Read More Link */}
          <motion.a
            href={blog.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium transition-colors duration-300"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
            whileHover={{ x: 5 }}
          >
            Read More
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowRight size={16} className="group-hover/link:text-purple-300" />
            </motion.div>
          </motion.a>

          {/* Decorative elements */}
          <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
            <ExternalLink size={20} className="text-purple-400" />
          </div>
        </div>

        {/* Animated border gradient */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.4), transparent)',
            transform: 'translateX(-100%)',
          }}
          animate={{
            transform: ['translateX(-100%)', 'translateX(100%)'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>
    </motion.article>
  );
};

const Blog: React.FC<BlogProps> = ({ blogs }) => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Insights & Articles
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Sharing knowledge and exploring the frontiers of data science and AI
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <BlogCard key={blog.title} blog={blog} index={index} />
          ))}
        </div>

        {/* Background decoration */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>
    </section>
  );
};

export default Blog;