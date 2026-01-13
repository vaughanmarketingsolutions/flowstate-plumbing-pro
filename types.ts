
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  priceStart: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  content: string;
  location: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
