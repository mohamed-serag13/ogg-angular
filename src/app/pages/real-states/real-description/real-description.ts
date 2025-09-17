import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from "@angular/router";
import { isPlatformBrowser } from '@angular/common';

declare var Swiper: any;

@Component({
  selector: 'app-real-description',
  imports: [RouterModule],
  templateUrl: './real-description.html',
  styleUrl: './real-description.css'
})
export class RealDescription implements AfterViewInit, OnDestroy {
  private swipers: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        this.initializeRealEstateSwiper();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    this.swipers.forEach(swiper => {
      if (swiper && swiper.destroy) {
        swiper.destroy(true, true);
      }
    });
    this.swipers = [];
  }

  private initializeRealEstateSwiper(): void {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper is not loaded');
      return;
    }

    // Initialize Real Estate Special Buildings Swiper
    const realEstateEl = document.querySelector('#special-buildings-swiper');
    if (realEstateEl && !realEstateEl.classList.contains('swiper-initialized')) {
      const realEstateSwiper = new Swiper('#special-buildings-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        breakpoints: {
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        },
      });
      this.swipers.push(realEstateSwiper);
    }
  }
}
