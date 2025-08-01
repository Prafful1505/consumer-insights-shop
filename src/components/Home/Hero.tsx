import React from 'react';
import { TrendingUp, Shield, Download } from 'lucide-react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Premium Analytics Reports for Strategic Decision Making
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Access comprehensive market intelligence, industry insights, and data-driven 
              research from leading analysts worldwide. Make informed decisions with our 
              premium report collection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('reports')}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Browse Reports
              </button>
              <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Learn More
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <TrendingUp className="h-12 w-12 text-blue-200 mb-4" />
              <h3 className="font-semibold mb-2">Market Intelligence</h3>
              <p className="text-blue-100 text-sm">Comprehensive market analysis and trend forecasting</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <Shield className="h-12 w-12 text-blue-200 mb-4" />
              <h3 className="font-semibold mb-2">Trusted Sources</h3>
              <p className="text-blue-100 text-sm">Reports from verified industry experts and analysts</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg sm:col-span-2">
              <Download className="h-12 w-12 text-blue-200 mb-4" />
              <h3 className="font-semibold mb-2">Instant Access</h3>
              <p className="text-blue-100 text-sm">Download reports immediately after purchase in multiple formats</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;