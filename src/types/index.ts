export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  purchaseHistory: string[];
}

export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  originalPrice?: number;
  publishDate: string;
  pages: number;
  format: 'PDF' | 'Excel' | 'PowerPoint';
  preview?: string;
  tags: string[];
  featured: boolean;
  downloadCount: number;
  rating: number;
  thumbnail: string;
}

export interface CartItem {
  reportId: string;
  report: Report;
  quantity: number;
}

export interface Purchase {
  id: string;
  userId: string;
  reportId: string;
  purchaseDate: string;
  amount: number;
  downloadUrl?: string;
  expiresAt?: string;
}