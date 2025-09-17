import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { RouterLink } from "@angular/router";
import { isPlatformBrowser } from '@angular/common';

declare var Swiper: any;

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements AfterViewInit, OnDestroy {
  private swipers: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    // Only run in browser environment
    if (isPlatformBrowser(this.platformId)) {
      // Scroll to top when component loads
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Initialize Swipers after view is rendered
      setTimeout(() => {
        this.initializeAmenitiesSwiper();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    // Clean up Swipers when component is destroyed
    this.swipers.forEach(swiper => {
      if (swiper && swiper.destroy) {
        swiper.destroy(true, true);
      }
    });
    this.swipers = [];
  }

  private initializeAmenitiesSwiper(): void {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper is not loaded');
      return;
    }

    // Initialize Amenities Slider
    const amenitiesEl = document.querySelector('#amenities-slider');
    if (amenitiesEl && !amenitiesEl.classList.contains('swiper-initialized')) {
      const amenitiesSwiper = new Swiper('#amenities-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: false,
        navigation: {
          nextEl: '.amenities-next',
          prevEl: '.amenities-prev',
        },
        breakpoints: {
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        },
      });
      this.swipers.push(amenitiesSwiper);
    }
  }
}
