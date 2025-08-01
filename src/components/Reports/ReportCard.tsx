import React from 'react';
import { Calendar, FileText, Star, Download, Tag } from 'lucide-react';
import { Report } from '../../types';
import { useCart } from '../../context/CartContext';

interface ReportCardProps {
  report: Report;
  onViewReport: (reportId: string) => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ report, onViewReport }) => {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price / 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={report.thumbnail}
          alt={report.title}
          className="w-full h-48 object-cover"
        />
        {report.originalPrice && (
          <div className="absolute top-3 left-3">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
              Save {Math.round(((report.originalPrice - report.price) / report.originalPrice) * 100)}%
            </span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-xs px-2 py-1 rounded-full font-semibold">
            {report.format}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <Tag className="h-4 w-4 mr-1" />
          <span>{report.category}</span>
        </div>
        
        <h3 
          className="text-lg font-semibold text-gray-900 mb-2 cursor-pointer hover:text-blue-600 transition-colors line-clamp-2"
          onClick={() => onViewReport(report.id)}
        >
          {report.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {report.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{formatDate(report.publishDate)}</span>
          </div>
          <div className="flex items-center">
            <FileText className="h-4 w-4 mr-1" />
            <span>{report.pages} pages</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-1 text-yellow-400" />
            <span>{report.rating}</span>
          </div>
          <div className="flex items-center">
            <Download className="h-4 w-4 mr-1" />
            <span>{report.downloadCount.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">
              {formatPrice(report.price)}
            </span>
            {report.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(report.originalPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() => addToCart(report)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportCard;