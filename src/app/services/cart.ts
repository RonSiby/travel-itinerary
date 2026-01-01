import { Injectable } from '@angular/core';
import { Itinerary } from '../models/itinerary';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  getCart(): Itinerary[] {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  }

  addToCart(item: Itinerary) {
    const cart = this.getCart();
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  clearCart() {
    localStorage.removeItem('cart');
  }
}
