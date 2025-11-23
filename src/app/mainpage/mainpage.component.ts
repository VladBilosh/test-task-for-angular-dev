import { Component, OnInit, OnDestroy } from '@angular/core';
import { finalize } from 'rxjs/operators';

import { WeatherService } from './weather.service';
import { WeatherData } from './weather.interface';

interface CarouselSlide {
  image: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-mainpage',
  templateUrl: './mainpage.component.html',
  styleUrls: ['./mainpage.component.scss'],
})
export class MainpageComponent implements OnInit, OnDestroy {
  weatherData: WeatherData | null = null;
  isLoadingWeather = false;
  weatherError: string | null = null;

  // Carousel properties
  currentSlideIndex = 0;
  carouselSlides: CarouselSlide[] = [
    {
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
      title: 'IT Solutions & Innovation',
      description: 'We provide cutting-edge IT solutions, software development, and digital transformation services to help businesses thrive in the digital age.',
    },
    {
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
      title: 'Software Development',
      description: 'Expert development teams creating modern web and mobile applications using the latest technologies and best practices.',
    },
    {
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
      title: 'Cloud & Infrastructure',
      description: 'Scalable cloud solutions and infrastructure management to support your business growth and digital transformation.',
    },
    {
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop',
      title: 'AI & Machine Learning',
      description: 'Harness the power of artificial intelligence and machine learning to automate processes and gain valuable insights.',
    },
  ];
  private carouselInterval: any;

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.loadWeather();
    this.startCarouselAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopCarouselAutoPlay();
  }

  // Carousel methods
  get currentSlide(): CarouselSlide {
    return this.carouselSlides[this.currentSlideIndex];
  }

  goToSlide(index: number): void {
    if (index >= 0 && index < this.carouselSlides.length) {
      this.currentSlideIndex = index;
      this.resetCarouselAutoPlay();
    }
  }

  nextSlide(): void {
    this.currentSlideIndex = (this.currentSlideIndex + 1) % this.carouselSlides.length;
    this.resetCarouselAutoPlay();
  }

  previousSlide(): void {
    this.currentSlideIndex =
      this.currentSlideIndex === 0
        ? this.carouselSlides.length - 1
        : this.currentSlideIndex - 1;
    this.resetCarouselAutoPlay();
  }

  startCarouselAutoPlay(): void {
    this.carouselInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Change slide every 5 seconds
  }

  stopCarouselAutoPlay(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
      this.carouselInterval = null;
    }
  }

  resetCarouselAutoPlay(): void {
    this.stopCarouselAutoPlay();
    this.startCarouselAutoPlay();
  }

  loadWeather(): void {
    // Using a demo API key - in production, this should come from environment
    const apiKey = 'demo'; // This will fail, but shows the structure
    const city = 'London';

    this.isLoadingWeather = true;
    this.weatherError = null;

    // For demo purposes, we'll create mock data since we don't have a real API key
    // In real implementation, uncomment the service call
    /*
    this.weatherService
      .getWeatherData(city, apiKey)
      .pipe(
        finalize(() => {
          this.isLoadingWeather = false;
        })
      )
      .subscribe({
        next: (data) => {
          this.weatherData = data;
        },
        error: (err) => {
          this.weatherError = 'Failed to load weather data.';
          console.error('Error loading weather:', err);
        },
      });
    */

    // Mock data for demonstration - matching the README example
    setTimeout(() => {
      this.weatherData = {
        coord: {
          lon: 10.99,
          lat: 44.34,
        },
        weather: [
          {
            id: 501,
            main: 'Rain',
            description: 'moderate rain',
            icon: '10d',
          },
        ],
        base: 'stations',
        main: {
          temp: 298.48,
          feels_like: 298.74,
          temp_min: 297.56,
          temp_max: 300.05,
          pressure: 1015,
          humidity: 64,
          sea_level: 1015,
          grnd_level: 933,
        },
        visibility: 10000,
        wind: {
          speed: 0.62,
          deg: 349,
          gust: 1.18,
        },
        rain: {
          '1h': 3.16,
        },
        clouds: {
          all: 100,
        },
        dt: 1661870592,
        sys: {
          type: 2,
          id: 2075663,
          country: 'IT',
          sunrise: 1661834187,
          sunset: 1661882248,
        },
        timezone: 7200,
        id: 3163858,
        name: 'Zocca',
        cod: 200,
      };
      this.isLoadingWeather = false;
    }, 1000);
  }

  getWeatherJson(): string {
    return JSON.stringify(this.weatherData, null, 2);
  }
}
