import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const DataVisualization: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = chartRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 300;

    // Sample data points
    const dataPoints = Array.from({ length: 50 }, (_, i) => ({
      x: Math.random() * 350 + 25,
      y: Math.random() * 250 + 25,
      value: Math.random() * 100,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid
      ctx.strokeStyle = 'rgba(15, 95, 217, 0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i++) {
        const x = (canvas.width / 10) * i;
        const y = (canvas.height / 10) * i;
        
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw data points
      dataPoints.forEach((point, index) => {
        const radius = (point.value / 100) * 8 + 2;
        const opacity = 0.6 + (point.value / 100) * 0.4;
        
        // Animate points
        point.x += Math.sin(Date.now() * 0.001 + index) * 0.5;
        point.y += Math.cos(Date.now() * 0.001 + index) * 0.5;
        
        // Keep points in bounds
        if (point.x < 25) point.x = 25;
        if (point.x > 375) point.x = 375;
        if (point.y < 25) point.y = 25;
        if (point.y > 275) point.y = 275;
        
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        
        const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
        gradient.addColorStop(0, `rgba(15, 95, 217, ${opacity})`);
        gradient.addColorStop(1, `rgba(7, 116, 140, ${opacity * 0.5})`);
        
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Glow effect
        ctx.shadowColor = '#0F5FD9';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw connections between nearby points
      ctx.strokeStyle = 'rgba(15, 95, 217, 0.3)';
      ctx.lineWidth = 1;
      
      for (let i = 0; i < dataPoints.length; i++) {
        for (let j = i + 1; j < dataPoints.length; j++) {
          const dx = dataPoints[i].x - dataPoints[j].x;
          const dy = dataPoints[i].y - dataPoints[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 80) {
            ctx.beginPath();
            ctx.moveTo(dataPoints[i].x, dataPoints[i].y);
            ctx.lineTo(dataPoints[j].x, dataPoints[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Live Data Insights
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real-time visualization of data patterns and machine learning model performance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Animated Chart */}
          <motion.div
            className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">ML Model Clusters</h3>
            <div className="flex justify-center">
              <canvas
                ref={chartRef}
                className="border border-blue-500/20 rounded-lg"
                style={{ background: 'rgba(0, 0, 0, 0.2)' }}
              />
            </div>
          </motion.div>

          {/* Model Performance Metrics */}
          <motion.div
            className="backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-white/10"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">Model Performance</h3>
            <div className="space-y-6">
              {[
                { label: 'Accuracy', value: 94.2, color: '#10B981' },
                { label: 'Precision', value: 91.8, color: '#3B82F6' },
                { label: 'Recall', value: 88.5, color: '#8B5CF6' },
                { label: 'F1-Score', value: 90.1, color: '#EF4444' },
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className="space-y-2"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">{metric.label}</span>
                    <span className="text-white font-bold">{metric.value}%</span>
                  </div>
                  <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className="absolute top-0 left-0 h-full rounded-full"
                      style={{ backgroundColor: metric.color }}
                      initial={{ width: '0%' }}
                      whileInView={{ width: `${metric.value}%` }}
                      transition={{ delay: index * 0.1 + 0.2, duration: 1, ease: 'easeOut' }}
                    />
                    <div
                      className="absolute top-0 left-0 h-full rounded-full opacity-50 animate-pulse"
                      style={{
                        backgroundColor: metric.color,
                        width: `${metric.value}%`,
                        boxShadow: `0 0 10px ${metric.color}`,
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DataVisualization;