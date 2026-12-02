import React, { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import FeaturedProject from './components/FeaturedProject';
import Projects from './components/Projects';
import DataVisualization from './components/DataVisualization';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuantumMesh from './components/QuantumMesh';
import CursorTrail from './components/CursorTrail';

interface AppData {
  personal: {
    name: string;
    tagline: string;
    title: string;
    resumeUrl: string;
  };
  skills: Array<{
    name: string;
    level: number;
    icon: string;
  }>;
  featuredProject: {
    name: string;
    description: string;
    techStack: string[];
    github: string;
    liveDemo: string;
    image: string;
  };
  projects: Array<{
    name: string;
    description: string;
    techStack: string[];
    github: string;
    liveDemo: string;
    image: string;
  }>;
  blogs: Array<{
    title: string;
    excerpt: string;
    link: string;
    date: string;
  }>;
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
}

const App: React.FC = () => {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json');
        const jsonData = await response.json();
        setData(jsonData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    // Update page title
    if (data) {
      document.title = `${data.personal.name} - ${data.personal.title}`;
    }
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading the future...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-2">Failed to load data</h1>
          <p className="text-gray-400">Please refresh the page to try again</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background Effects */}
      <QuantumMesh />
      <CursorTrail />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <section id="home">
          <Hero data={data.personal} />
        </section>
        
        <section id="skills">
          <Skills skills={data.skills} />
        </section>
        
        <section id="featured">
          <FeaturedProject project={data.featuredProject} />
        </section>
        
        <section id="projects">
          <Projects projects={data.projects} />
        </section>
        
        <section id="data-viz">
          <DataVisualization />
        </section>
        
        <section id="blog">
          <Blog blogs={data.blogs} />
        </section>
        
        <section id="contact">
          <Contact contact={data.contact} />
        </section>
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Global Styles */}
      <style jsx global>{`
        ::selection {
          background: rgba(15, 95, 217, 0.3);
          color: white;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #07748C 0%, #0F5FD9 100%);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #0F5FD9 0%, #00FFFF 100%);
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        @keyframes holographic {
          0%, 100% {
            filter: hue-rotate(0deg) brightness(1);
          }
          25% {
            filter: hue-rotate(90deg) brightness(1.2);
          }
          50% {
            filter: hue-rotate(180deg) brightness(1);
          }
          75% {
            filter: hue-rotate(270deg) brightness(1.2);
          }
        }
        
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
};

export default App;