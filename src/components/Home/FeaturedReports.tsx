import React from 'react';
import { mockReports } from '../../data/mockData';
import ReportCard from '../Reports/ReportCard';

interface FeaturedReportsProps {
  onNavigate: (page: string) => void;
  onViewReport: (reportId: string) => void;
}

const FeaturedReports: React.FC<FeaturedReportsProps> = ({ onNavigate, onViewReport }) => {
  const featuredReports = mockReports.filter(report => report.featured).slice(0, 3);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Reports</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and impactful analytics reports, trusted by industry leaders worldwide.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredReports.map(report => (
            <ReportCard 
              key={report.id} 
              report={report} 
              onViewReport={onViewReport}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('reports')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            View All Reports
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedReports;