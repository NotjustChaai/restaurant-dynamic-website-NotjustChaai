import { Component, OnInit } from '@angular/core';
import {
  ApiService,
  RestaurantAbout,
  OpeningHour
} from '../../service/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  imports: [CommonModule],
  styleUrl: './footer.css',
})
export class Footer implements OnInit {

  aboutData: RestaurantAbout | null = null;

  openingHours: OpeningHour[] = [];

  restaurantName: string = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {

    // Load cached data first
    const cached = this.api.getCachedAbout();

    if (cached) {
      this.setData(cached);
    }

    // Fetch fresh data
    this.api.getRestaurantAbout().subscribe((res) => {
      this.setData(res);
    });

  }

  setData(data: RestaurantAbout): void {

    this.aboutData = data;

    this.openingHours =
      this.api.getOpeningHoursFromAbout(data);

    this.restaurantName =
      data?.restaurant_name || 'My Restaurant';

  }

}