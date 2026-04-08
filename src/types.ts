export interface MenuItem {
  id: string;
  name: string;
  category: string;
  halfPrice?: number;
  fullPrice?: number;
  price?: number; // For items with single price
  description?: string;
  isBestseller?: boolean;
  isVeg: boolean;
  image?: string;
  customizable?: boolean;
  isCombo?: boolean;
  comboOptions?: {
    title: string;
    options: string[];
    limit: number;
  }[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedSize: 'half' | 'full' | 'single';
  customizations?: {
    spiceLevel?: 'Mild' | 'Medium' | 'Hot';
    preferences?: string[];
    comboSelections?: Record<string, string[]>;
  };
}

export interface RestaurantInfo {
  name: string;
  subtitle: string;
  address: string;
  phone: string;
  zomatoLink: string;
  googleMapsEmbed: string;
  googleMapsLink: string;
  cuisines: string[];
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  applicableProductIds: string[]; // List of MenuItem IDs it applies to
  isActive: boolean;
}
