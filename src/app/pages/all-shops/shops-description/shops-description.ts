import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

declare var Swiper: any;

@Component({
  selector: 'app-shops-description',
  imports: [RouterModule],
  templateUrl: './shops-description.html',
  styleUrls: ['./shops-description.css']
})
export class ShopsDescription implements AfterViewInit, OnDestroy {
  private swipers: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        this.initializeShopClientSwiper();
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

  private initializeShopClientSwiper(): void {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper is not loaded');
      return;
    }

    // Initialize Shop Client Swiper
    const shopClientEl = document.querySelector('#shop-client-swiper');
    if (shopClientEl && !shopClientEl.classList.contains('swiper-initialized')) {
      const shopClientSwiper = new Swiper('#shop-client-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        breakpoints: {
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        },
      });
      this.swipers.push(shopClientSwiper);
    }
  }
}
