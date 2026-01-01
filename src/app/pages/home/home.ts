import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Itinerary } from '../../models/itinerary';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {

  destinations = ['India', 'France', 'Japan'];
  selectedDestination = 'India';

  itineraries: Itinerary[] = [
    {
      id: 1,
      country: 'India',
      place: 'Goa',
      food: 'Both',
      activities: ['Beach', 'Water Sports'],
      hotel: 'Resort',
      nights: 3,
      flightCharges: 5000,
      totalCost: 25000
    },
    {
      id: 2,
      country: 'India',
      place: 'Manali',
      food: 'Veg',
      activities: ['Trekking', 'Snow'],
      hotel: 'Hotel',
      nights: 4,
      flightCharges: 6000,
      totalCost: 30000
    },
    {
      id: 3,
      country: 'France',
      place: 'Paris',
      food: 'Both',
      activities: ['Museums', 'Sightseeing'],
      hotel: 'Luxury Hotel',
      nights: 3,
      flightCharges: 45000,
      totalCost: 120000
    },
    {
      id: 4,
      country: 'Japan',
      place: 'Tokyo',
      food: 'Non-Veg',
      activities: ['City Tour', 'Shopping'],
      hotel: 'Business Hotel',
      nights: 4,
      flightCharges: 50000,
      totalCost: 135000
    }
  ];

  constructor(private cartService: CartService) {}

  get filteredItineraries() {
    return this.itineraries.filter(
      item => item.country === this.selectedDestination
    );
  }

  addToCart(item: Itinerary) {
    this.cartService.addToCart(item);
    alert('Package added to cart');
  }
}
