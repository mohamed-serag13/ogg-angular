import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

declare var Swiper: any;

@Component({
  selector: 'app-service-description',
  imports: [RouterModule],
  templateUrl: './service-description.html',
  styleUrl: './service-description.css'
})
export class ServiceDescription implements AfterViewInit, OnDestroy {
  private swipers: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        this.initializeSwipers();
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

  private initializeSwipers(): void {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper is not loaded');
      return;
    }

    // Initialize Client Swiper
    const clientEl = document.querySelector('#client-swiper');
    if (clientEl && !clientEl.classList.contains('swiper-initialized')) {
      const clientSwiper = new Swiper('#client-swiper', {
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
      this.swipers.push(clientSwiper);
    }

    // Initialize Similar Services Swiper
    const similarServicesEl = document.querySelector('#similar-services-swiper');
    if (similarServicesEl && !similarServicesEl.classList.contains('swiper-initialized')) {
      const similarServicesSwiper = new Swiper('#similar-services-swiper', {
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
      this.swipers.push(similarServicesSwiper);
    }
  }
}
