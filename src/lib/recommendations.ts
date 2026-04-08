import { MenuItem, CartItem } from '../types';
import { menuData } from '../data/menu';

export const getRecommendations = (cart: CartItem[], orderHistory: any[] = []) => {
  const recommendations: { item: MenuItem; reason: string; type: 'history' | 'pairing' }[] = [];
  
  // 1. History based recommendations
  if (orderHistory.length > 0) {
    const historyItemIds = new Set();
    orderHistory.forEach(order => {
      order.items?.forEach((item: any) => historyItemIds.add(item.id));
    });
    
    // Find top 2 items from history not in current cart
    const historyItems = menuData
      .filter(item => historyItemIds.has(item.id) && !cart.some(c => c.id === item.id))
      .slice(0, 2);
      
    historyItems.forEach(item => {
      recommendations.push({
        item,
        reason: "You've loved this before!",
        type: 'history'
      });
    });
  }
  
  // 2. Pairing based recommendations
  const cartCategories = new Set(cart.map(item => item.category));
  
  const pairings: Record<string, string[]> = {
    'Steam Momos': ['Soft Drink', 'Soup'],
    'Kurkure Momos': ['Soft Drink', 'Chinese Snacks'],
    'Veg Noodles': ['Chinese Snacks', 'Gravy Momos'],
    'Chicken Noodles': ['Chinese Snacks', 'Non Veg Tandoori Items'],
    'Rice': ['Veg & Non Veg Gravy', 'Soup'],
    'Soya Chaap': ['Rumali Roti', 'Soft Drink'],
    'Tandoori Momos': ['Soft Drink', 'Soup']
  };
  
  cart.forEach(cartItem => {
    const suggestedCategories = pairings[cartItem.category] || [];
    suggestedCategories.forEach(cat => {
      if (!cartCategories.has(cat)) {
        const pairingItem = menuData.find(m => m.category === cat && !cart.some(c => c.id === m.id));
        if (pairingItem && !recommendations.some(r => r.item.id === pairingItem.id)) {
          recommendations.push({
            item: pairingItem,
            reason: `Pairs perfectly with your ${cartItem.name}!`,
            type: 'pairing'
          });
        }
      }
    });
  });
  
  // 3. Fallback: Bestsellers
  if (recommendations.length < 3) {
    const bestsellers = menuData
      .filter(item => item.isBestseller && !cart.some(c => c.id === item.id) && !recommendations.some(r => r.item.id === item.id))
      .slice(0, 3 - recommendations.length);
      
    bestsellers.forEach(item => {
      recommendations.push({
        item,
        reason: "Our most popular choice!",
        type: 'pairing'
      });
    });
  }
  
  return recommendations.slice(0, 4);
};
