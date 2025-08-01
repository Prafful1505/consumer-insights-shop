import React from 'react';
import { ArrowLeft, Calendar, FileText, Star, Download, Tag, Shield, Clock } from 'lucide-react';
import { mockReports } from '../../data/mockData';
import { useCart } from '../../context/CartContext';

interface ReportDetailProps {
  reportId: string;
  onBack: () => void;
}

const ReportDetail: React.FC<ReportDetailProps> = ({ reportId, onBack }) => {
  const { addToCart } = useCart();
  const report = mockReports.find(r => r.id === reportId);

  if (!report) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Report not found</h2>
        <button
          onClick={onBack}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price / 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Reports
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <img
                src={report.thumbnail}
                alt={report.title}
                className="w-full h-64 object-cover"
              />
              
              <div className="p-8">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Tag className="h-4 w-4 mr-2" />
                  <span>{report.category}</span>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {report.title}
                </h1>
                
                <p className="text-lg text-gray-600 mb-8">
                  {report.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 p-6 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-500">Published</div>
                    <div className="font-semibold">{formatDate(report.publishDate)}</div>
                  </div>
                  <div className="text-center">
                    <FileText className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-500">Pages</div>
                    <div className="font-semibold">{report.pages}</div>
                  </div>
                  <div className="text-center">
                    <Star className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-500">Rating</div>
                    <div className="font-semibold">{report.rating}/5</div>
                  </div>
                  <div className="text-center">
                    <Download className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-500">Downloads</div>
                    <div className="font-semibold">{report.downloadCount.toLocaleString()}</div>
                  </div>
                </div>

                {/* What's Included */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Included</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 text-green-500 mr-3" />
                      <span>Comprehensive {report.pages}-page analysis</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 text-green-500 mr-3" />
                      <span>Executive summary and key findings</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 text-green-500 mr-3" />
                      <span>Data tables and charts</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 text-green-500 mr-3" />
                      <span>Market forecasts and recommendations</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-blue-500 mr-3" />
                      <span>Instant download after purchase</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Topics Covered</h3>
                  <div className="flex flex-wrap gap-2">
                    {report.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-3 mb-2">
                  <span className="text-3xl font-bold text-gray-900">
                    {formatPrice(report.price)}
                  </span>
                  {report.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(report.originalPrice)}
                    </span>
                  )}
                </div>
                {report.originalPrice && (
                  <div className="text-sm text-green-600 font-semibold">
                    Save {formatPrice(report.originalPrice - report.price)} 
                    ({Math.round(((report.originalPrice - report.price) / report.originalPrice) * 100)}% off)
                  </div>
                )}
              </div>

              <button
                onClick={() => addToCart(report)}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-4"
              >
                Add to Cart
              </button>

              <div className="text-center text-sm text-gray-500 mb-6">
                <div className="flex items-center justify-center">
                  <Shield className="h-4 w-4 mr-1" />
                  <span>Secure payment processing</span>
                </div>
              </div>

              {/* Report Details */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Report Details</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Format:</span>
                    <span className="font-medium">{report.format}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Pages:</span>
                    <span className="font-medium">{report.pages}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Published:</span>
                    <span className="font-medium">{formatDate(report.publishDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Category:</span>
                    <span className="font-medium">{report.category}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetail;