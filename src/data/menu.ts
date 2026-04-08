import { MenuItem, RestaurantInfo } from '../types';

export const restaurantInfo: RestaurantInfo = {
  name: "Saugat Food Hub",
  subtitle: "Indian • Chinese • Momos • Rolls • Tandoori",
  address: "A-84, Om Vihar, Near Santoshi Mata Mandir, Pillar No. 700, Uttam Nagar, New Delhi - 110059",
  phone: "+91 9220253685",
  zomatoLink: "https://zomato.onelink.me/xqzv/lec2af07",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.123456789012!2d77.058!3d28.625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d050000000001%3A0x0000000000000000!2sSaugat%20Food%20Hub!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
  googleMapsLink: "https://maps.app.goo.gl/X9X9X9X9X9X9X9X9X", // Placeholder, user should provide real link
  cuisines: ["Indian", "Chinese", "Momos", "Rolls", "Tandoori", "Rice", "Soups", "Combos"]
};

export const menuData: MenuItem[] = [
  // Steam Momos
  { id: 'm1', name: 'Veg Momo', category: 'Steam Momos', halfPrice: 50, fullPrice: 80, isVeg: true, isBestseller: true, customizable: true, image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=400&q=80' },
  { id: 'm2', name: 'Paneer Momo', category: 'Steam Momos', halfPrice: 60, fullPrice: 100, isVeg: true, customizable: true, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db06?auto=format&fit=crop&w=400&q=80' },
  { id: 'm3', name: 'Chicken Momo', category: 'Steam Momos', halfPrice: 60, fullPrice: 100, isVeg: false, isBestseller: true, customizable: true, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },

  // Combos
  {
    id: 'combo-party-pack',
    name: 'Momo Party Pack',
    category: 'Combos',
    price: 499,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isCombo: true,
    isBestseller: true,
    description: 'Perfect for groups! Choose 2 types of Momos and 2 Drinks.',
    comboOptions: [
      {
        title: 'Choose Momos (Select 2)',
        limit: 2,
        options: ['Veg Steamed Momo', 'Veg Fried Momo', 'Paneer Steamed Momo', 'Paneer Fried Momo']
      },
      {
        title: 'Choose Drinks (Select 2)',
        limit: 2,
        options: ['Coke', 'Sprite', 'Thums Up', 'Cold Coffee']
      }
    ]
  },
  
  // Kurkure Momos
  { id: 'k1', name: 'Veg Kurkure Momos', category: 'Kurkure Momos', halfPrice: 70, fullPrice: 120, isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=400&q=80' },
  { id: 'k2', name: 'Paneer Kurkure Momo', category: 'Kurkure Momos', halfPrice: 80, fullPrice: 140, isVeg: true, image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=400&q=80' },
  { id: 'k3', name: 'Chicken Kurkure Momo', category: 'Kurkure Momos', halfPrice: 80, fullPrice: 140, isVeg: false, image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=400&q=80' },

  // Gravy Momos
  { id: 'g1', name: 'Veg Gravy Momos', category: 'Gravy Momos', halfPrice: 70, fullPrice: 120, isVeg: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=400&q=80' },
  { id: 'g2', name: 'Paneer Gravy Momo', category: 'Gravy Momos', halfPrice: 80, fullPrice: 140, isVeg: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=400&q=80' },
  { id: 'g3', name: 'Chicken Gravy Momo', category: 'Gravy Momos', halfPrice: 80, fullPrice: 140, isVeg: false, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=400&q=80' },
  { id: 'g4', name: 'Veg Chilli Momos', category: 'Gravy Momos', halfPrice: 90, fullPrice: 140, isVeg: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=400&q=80' },
  { id: 'g5', name: 'Paneer Chilli Momo', category: 'Gravy Momos', halfPrice: 100, fullPrice: 180, isVeg: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=400&q=80' },
  { id: 'g6', name: 'Chicken Chilli Momo', category: 'Gravy Momos', halfPrice: 100, fullPrice: 180, isVeg: false, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=400&q=80' },

  // Tandoori Momos
  { id: 't1', name: 'Veg Tandoori Momo', category: 'Tandoori Momos', halfPrice: 80, fullPrice: 140, isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },
  { id: 't2', name: 'Veg Afgani Momo', category: 'Tandoori Momos', halfPrice: 90, fullPrice: 140, isVeg: true, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },
  { id: 't3', name: 'Paneer Tandoori Momo', category: 'Tandoori Momos', halfPrice: 90, fullPrice: 150, isVeg: true, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },
  { id: 't4', name: 'Paneer Afgani Momo', category: 'Tandoori Momos', halfPrice: 90, fullPrice: 150, isVeg: true, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },
  { id: 't5', name: 'Chicken Tandoori Momo', category: 'Tandoori Momos', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },
  { id: 't6', name: 'Chicken Afgani Momo', category: 'Tandoori Momos', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },

  // Veg Noodles
  { id: 'vn1', name: 'Veg Noodles', category: 'Veg Noodles', halfPrice: 60, fullPrice: 100, isVeg: true, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
  { id: 'vn2', name: 'Veg Chilli Garlic Noodles', category: 'Veg Noodles', halfPrice: 70, fullPrice: 120, isVeg: true, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=400&q=80' },
  { id: 'vn3', name: 'Paneer Singapore Noodles', category: 'Veg Noodles', halfPrice: 80, fullPrice: 130, isVeg: true, image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=400&q=80' },
  { id: 'vn4', name: 'Veg Hakka Noodle', category: 'Veg Noodles', halfPrice: 80, fullPrice: 130, isVeg: true, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
  { id: 'vn5', name: 'Veg Singapore Noodle', category: 'Veg Noodles', halfPrice: 80, fullPrice: 130, isVeg: true, image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=400&q=80' },
  { id: 'vn6', name: 'Paneer Noodle', category: 'Veg Noodles', halfPrice: 80, fullPrice: 130, isVeg: true, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },

  // Chicken Noodles
  { id: 'cn1', name: 'Egg Noodles', category: 'Chicken Noodles', halfPrice: 80, fullPrice: 130, isVeg: false, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
  { id: 'cn2', name: 'Chilli Garlic Chicken Noodles', category: 'Chicken Noodles', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=400&q=80' },
  { id: 'cn3', name: 'Chicken Noodles', category: 'Chicken Noodles', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
  { id: 'cn4', name: 'Chicken Singapore Noodles', category: 'Chicken Noodles', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=400&q=80' },
  { id: 'cn5', name: 'Mix Chicken + Egg Noodles', category: 'Chicken Noodles', halfPrice: 110, fullPrice: 190, isVeg: false, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },

  // Chinese Snacks
  { id: 'cs1', name: 'Veg Spring Roll', category: 'Chinese Snacks', price: 70, isVeg: true, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs2', name: 'French Fry', category: 'Chinese Snacks', price: 90, isVeg: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs3', name: 'Chilli Potato', category: 'Chinese Snacks', halfPrice: 80, fullPrice: 130, isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs4', name: 'Honey Chilli Potato', category: 'Chinese Snacks', halfPrice: 90, fullPrice: 140, isVeg: true, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs5', name: 'Chilli Paneer Dry', category: 'Chinese Snacks', halfPrice: 130, fullPrice: 230, isVeg: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs6', name: 'Veg Manchurian Dry', category: 'Chinese Snacks', halfPrice: 100, fullPrice: 170, isVeg: true, image: 'https://images.unsplash.com/photo-1512058560366-cd2427ff56f3?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs7', name: 'Soya Chilli Chaap', category: 'Chinese Snacks', halfPrice: 110, fullPrice: 190, isVeg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs8', name: 'Chilli Chicken Dry', category: 'Chinese Snacks', halfPrice: 140, fullPrice: 250, isVeg: false, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
  { id: 'cs9', name: 'Chicken Manchurian Dry', category: 'Chinese Snacks', halfPrice: 140, fullPrice: 250, isVeg: false, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },

  // Veg & Non Veg Gravy
  { id: 'gvy1', name: 'Veg Manchurian Gravy', category: 'Veg & Non Veg Gravy', halfPrice: 110, fullPrice: 190, isVeg: true, image: 'https://images.unsplash.com/photo-1512058560366-cd2427ff56f3?auto=format&fit=crop&w=400&q=80' },
  { id: 'gvy2', name: 'Chilli Paneer Gravy', category: 'Veg & Non Veg Gravy', halfPrice: 140, fullPrice: 250, isVeg: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80' },
  { id: 'gvy3', name: 'Chilli Chicken Gravy', category: 'Veg & Non Veg Gravy', halfPrice: 150, fullPrice: 270, isVeg: false, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },
  { id: 'gvy4', name: 'Chicken Manchurian Gravy', category: 'Veg & Non Veg Gravy', halfPrice: 150, fullPrice: 270, isVeg: false, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80' },

  // Rice
  { id: 'r1', name: 'Veg Fried Rice', category: 'Rice', halfPrice: 80, fullPrice: 130, isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80' },
  { id: 'r2', name: 'Veg Chilli Garlic Fried Rice', category: 'Rice', halfPrice: 80, fullPrice: 130, isVeg: true, image: 'https://images.unsplash.com/photo-1512058560366-cd2427ff56f3?auto=format&fit=crop&w=400&q=80' },
  { id: 'r3', name: 'Paneer Fried Rice', category: 'Rice', halfPrice: 90, fullPrice: 150, isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80' },
  { id: 'r4', name: 'Veg Mix Paneer Fried Rice', category: 'Rice', halfPrice: 90, fullPrice: 150, isVeg: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80' },

  // Non Veg Rice
  { id: 'nr1', name: 'Egg Fried Rice', category: 'Non Veg Rice', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80' },
  { id: 'nr2', name: 'Chicken Fried Rice', category: 'Non Veg Rice', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80' },
  { id: 'nr3', name: 'Chicken Garlic Fried Rice', category: 'Non Veg Rice', halfPrice: 90, fullPrice: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1512058560366-cd2427ff56f3?auto=format&fit=crop&w=400&q=80' },
  { id: 'nr4', name: 'Mix Chicken with Egg Fried Rice', category: 'Non Veg Rice', halfPrice: 110, fullPrice: 190, isVeg: false, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80' },

  // Soup
  { id: 's1', name: 'Vegetable Soup', category: 'Soup', price: 90, isVeg: true, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
  { id: 's2', name: 'Veg Hot & Sour Soup', category: 'Soup', price: 90, isVeg: true, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
  { id: 's3', name: 'Veg Manchow Soup', category: 'Soup', price: 90, isVeg: true, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
  { id: 's4', name: 'Chicken Manchow Soup', category: 'Non Veg Soup', price: 100, isVeg: false, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },
  { id: 's5', name: 'Chicken Hot & Sour Soup', category: 'Non Veg Soup', price: 100, isVeg: false, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80' },

  // Soya Chaap
  { id: 'sc1', name: 'Afghani Chaap', category: 'Soya Chaap', halfPrice: 110, fullPrice: 190, isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80' },
  { id: 'sc2', name: 'Tandoori Chaap', category: 'Soya Chaap', halfPrice: 110, fullPrice: 190, isVeg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80' },
  { id: 'sc3', name: 'Achari Chaap', category: 'Soya Chaap', halfPrice: 110, fullPrice: 190, isVeg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80' },
  { id: 'sc4', name: 'Malai Chaap', category: 'Soya Chaap', halfPrice: 110, fullPrice: 190, isVeg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80' },

  // Paneer Tikka
  { id: 'pt1', name: 'Afghani Paneer Tikka', category: 'Paneer Tikka', halfPrice: 130, fullPrice: 220, isVeg: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80' },
  { id: 'pt2', name: 'Tandoori Paneer Tikka', category: 'Paneer Tikka', halfPrice: 130, fullPrice: 220, isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80' },
  { id: 'pt3', name: 'Achari Paneer Tikka', category: 'Paneer Tikka', halfPrice: 130, fullPrice: 220, isVeg: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80' },

  // Soya Chaap Roll
  { id: 'scr1', name: 'Afghani Chaap Roll', category: 'Soya Chaap Roll', halfPrice: 80, fullPrice: 150, isVeg: true, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },
  { id: 'scr2', name: 'Tandoori Chaap Roll', category: 'Soya Chaap Roll', halfPrice: 80, fullPrice: 150, isVeg: true, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },
  { id: 'scr3', name: 'Achari Chaap Roll', category: 'Soya Chaap Roll', halfPrice: 80, fullPrice: 150, isVeg: true, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },

  // Paneer Tikka Roll
  { id: 'ptr1', name: 'Afghani Paneer Tikka Roll', category: 'Paneer Tikka Roll', halfPrice: 100, fullPrice: 160, isVeg: true, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },
  { id: 'ptr2', name: 'Tandoori Paneer Tikka Roll', category: 'Paneer Tikka Roll', halfPrice: 100, fullPrice: 160, isVeg: true, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },
  { id: 'ptr3', name: 'Achari Paneer Tikka Roll', category: 'Paneer Tikka Roll', halfPrice: 100, fullPrice: 160, isVeg: true, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },

  // Rumali Roti
  { id: 'rr1', name: 'Rumali Roti', category: 'Rumali Roti', price: 10, isVeg: true, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80' },

  // Non Veg Tandoori Items
  { id: 'nvt1', name: 'Tandoori Chicken', category: 'Non Veg Tandoori Items', halfPrice: 210, fullPrice: 380, isVeg: false, isBestseller: true, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },
  { id: 'nvt2', name: 'Afghani Chicken', category: 'Non Veg Tandoori Items', halfPrice: 240, fullPrice: 380, isVeg: false, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80' },
  { id: 'nvt3', name: 'Chicken Seekh Kebab', category: 'Non Veg Tandoori Items', price: 140, isVeg: false, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80' },
  { id: 'nvt4', name: 'Mutton Seekh Kebab', category: 'Non Veg Tandoori Items', price: 160, isVeg: false, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80' },

  // Non Veg Rolls
  { id: 'nvr1', name: 'Chicken Seekh Kebab Roll', category: 'Non Veg Rolls', price: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },
  { id: 'nvr2', name: 'Mutton Seekh Kebab Roll', category: 'Non Veg Rolls', price: 150, isVeg: false, image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80' },

  // Soft Drink
  { id: 'sd1', name: 'Cold Drink', category: 'Soft Drink', price: 0, isVeg: true, description: 'On MRP', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80' },
  { id: 'sd2', name: 'Water', category: 'Soft Drink', price: 0, isVeg: true, description: 'On MRP', image: 'https://images.unsplash.com/photo-1548919973-5dea585f3968?auto=format&fit=crop&w=400&q=80' },

  // Combos (Idea 3)
  { 
    id: 'combo-momo-lover', 
    name: 'Momo Lover Combo', 
    category: 'Combos', 
    price: 199, 
    isVeg: true, 
    isBestseller: true,
    isCombo: true,
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=400&q=80',
    description: '1 Steam Momo + 1 Noodles + 1 Cold Drink',
    comboOptions: [
      { title: 'Select Momo', options: ['Veg Momo', 'Paneer Momo', 'Chicken Momo'], limit: 1 },
      { title: 'Select Noodles', options: ['Veg Noodles', 'Veg Chilli Garlic Noodles', 'Chicken Noodles'], limit: 1 },
      { title: 'Select Drink', options: ['Coke', 'Pepsi', 'Dew'], limit: 1 }
    ]
  },
  { 
    id: 'combo2', 
    name: 'Party Pack', 
    category: 'Combos', 
    price: 499, 
    isVeg: false, 
    isCombo: true,
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=400&q=80',
    description: '2 Steam Momos + 2 Noodles + 2 Rolls + 2 Drinks',
    comboOptions: [
      { title: 'Select 2 Momos', options: ['Veg Momo', 'Paneer Momo', 'Chicken Momo'], limit: 2 },
      { title: 'Select 2 Noodles', options: ['Veg Noodles', 'Chicken Noodles'], limit: 2 },
      { title: 'Select 2 Rolls', options: ['Veg Spring Roll', 'Afghani Chaap Roll'], limit: 2 }
    ]
  }
];

// Add customization flag to existing items (Idea 4)
menuData.forEach(item => {
  if (['Steam Momos', 'Kurkure Momos', 'Gravy Momos', 'Tandoori Momos', 'Veg Noodles', 'Chicken Noodles', 'Rice', 'Non Veg Rice'].includes(item.category)) {
    item.customizable = true;
  }
});

export const categories = Array.from(new Set(menuData.map(item => item.category)));
