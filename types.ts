
export interface Speaker {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
}

export interface Axis {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  popular?: boolean;
  features: {
    text: string;
    included: boolean;
  }[];
}
