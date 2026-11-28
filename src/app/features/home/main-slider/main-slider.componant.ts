import { Component } from '@angular/core';
import { OwlOptions, CarouselModule } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-main-slider',
  imports: [CarouselModule],
  templateUrl: './main-slider.componant.html',
  styleUrl: './main-slider.componant.css',
})
export class MainSliderComponant {

 customOptions: OwlOptions = {
  loop: true,
  items: 1,

  mouseDrag: true,
  touchDrag: true,
  pullDrag: true,

  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,

  smartSpeed: 700,

  dots: true,
  nav: true,
  navSpeed: 700,
  navText: ['', ''],

  responsive: {
    0: {
      items: 1,
      nav: false
    },
    768: {
      items: 1,
      nav: true
    }
  }
};
}