import { Component } from '@angular/core';
import { HomeService } from '../home.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  isMenuOpen = false;
  currentSlide = 0;
  trackingNumber = '';
  trackResult: any = null;
  trackError = '';
  loading = false;
  showShipmentModal = false;
  showDeliveryModal = false;

  slides = [
    {
      title: 'Express Delivery',
      description: 'Same day delivery for urgent packages',
      buttonText: 'Learn More'
    },
    {
      title: 'Global Shipping',
      description: 'Reliable worldwide shipping services',
      buttonText: 'Get Started'
    },
    {
      title: 'Track & Trace',
      description: 'Real-time package tracking',
      buttonText: 'Track Now'
    }
  ];

  constructor(private homeService: HomeService) {
    this.startSlideShow();
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
  }

  nextSlide() {
    this.currentSlide = this.currentSlide === this.slides.length - 1 ? 0 : this.currentSlide + 1;
  }

  private startSlideShow() {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  trackShipment() {
    this.trackError = '';
    this.trackResult = null;
    if (!this.trackingNumber?.trim()) {
      this.trackError = 'Please enter a tracking number.';
      return;
    }
    this.loading = true;
    this.homeService.trackShipment({ trackingNumber: this.trackingNumber.trim() }).subscribe(
      (res: any) => {
        this.loading = false;
        if (res?.status === 1 && res?.data != null) {
          this.trackResult = Array.isArray(res.data) ? res.data[0] : res.data;
          if (!this.trackResult) {
            this.trackError = res?.message || 'No tracking information found.';
          }
        } else {
          this.trackError = res?.message || 'No tracking information found.';
        }
      },
      () => {
        this.loading = false;
        this.trackError = 'Unable to fetch tracking details. Please try again.';
      }
    );
  }

  openShipmentDetails() {
    this.showShipmentModal = true;
  }

  openDeliveryDetails() {
    this.showDeliveryModal = true;
  }

  closeShipmentModal() {
    this.showShipmentModal = false;
  }

  closeDeliveryModal() {
    this.showDeliveryModal = false;
  }

  clearTrackResult() {
    this.trackResult = null;
    this.trackError = '';
  }

  formatDate(val: any): string {
    if (!val) return 'N/A';
    const d = new Date(val);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
}
