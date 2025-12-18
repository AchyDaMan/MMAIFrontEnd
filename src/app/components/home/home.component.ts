import { Component, HostListener, ViewChild, ElementRef, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {
  @ViewChild('backgroundVideo') videoElement!: ElementRef<HTMLVideoElement>;
  
  imageOpacity: number = 1;
  backgroundColor: string = 'transparent';
  videoLoaded: boolean = false;
  private playAttempts: number = 0;
  private maxPlayAttempts: number = 3;

  private isBrowser: boolean;

  constructor(private router: Router, @Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    // Set up intersection observer for better performance
    if (this.isBrowser) {
      this.setupVideoPlayback();
    }
  }

  onVideoLoaded(): void {
    this.videoLoaded = true;
    this.tryPlayVideo();
  }

  tryPlayVideo(): void {
    if (!this.videoElement?.nativeElement || this.playAttempts >= this.maxPlayAttempts) {
      return;
    }

    const video = this.videoElement.nativeElement;
    this.playAttempts++;

    // Ensure video is muted (required for autoplay)
    video.muted = true;
    video.volume = 0;

    const playPromise = video.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // console.log('Video autoplay started successfully');
          this.playAttempts = 0; // Reset on success
        })
        .catch((error) => {
          // console.log('Autoplay prevented:', error);
          // Fallback: try again after user interaction
          this.setupUserInteractionListener();
        });
    }
  }

  private setupVideoPlayback(): void {
    // Try to play video immediately
    setTimeout(() => this.tryPlayVideo(), 100);
    
    // Set up visibility change listener
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.videoElement?.nativeElement) {
        setTimeout(() => this.tryPlayVideo(), 200);
      }
    });
  }

  private setupUserInteractionListener(): void {
    const interactionEvents = ['click', 'touchstart', 'keydown', 'scroll'];
    
    const handleInteraction = () => {
      this.tryPlayVideo();
      // Remove listeners after first interaction
      interactionEvents.forEach(event => {
        document.removeEventListener(event, handleInteraction);
      });
    };

    interactionEvents.forEach(event => {
      document.addEventListener(event, handleInteraction, { once: true });
    });
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    if (!this.isBrowser) return;
    const scrollPosition = window.scrollY;
    const fadeThreshold = 500;
    this.imageOpacity = scrollPosition >= fadeThreshold ? 0 : 1;
    this.backgroundColor = this.imageOpacity === 0 ? 'white' : 'transparent';
  }

  openDemoVideo(): void {
    this.router.navigate(['/demo-video']);
  }

  openLetstart(): void {
    this.router.navigate(['/letsstart']);
  }
}