import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

declare var Swiper: any;

@Component({
  selector: 'app-campaines-description',
  imports: [RouterModule],
  templateUrl: './campaines-description.html',
  styleUrl: './campaines-description.css'
})
export class CampainesDescription implements AfterViewInit, OnDestroy {
  private swipers: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        this.initializeCompaniesClientSwiper();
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

  private initializeCompaniesClientSwiper(): void {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper is not loaded');
      return;
    }

    // Initialize Companies Client Swiper
    const companiesClientEl = document.querySelector('#companies-client-swiper');
    if (companiesClientEl && !companiesClientEl.classList.contains('swiper-initialized')) {
      const companiesClientSwiper = new Swiper('#companies-client-swiper', {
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
      this.swipers.push(companiesClientSwiper);
    }
  }
}

