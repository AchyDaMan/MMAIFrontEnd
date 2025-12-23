import { Component, PLATFORM_ID, Inject, OnInit, HostListener } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AppEnv } from '../../config/env';

@Component({
  selector: 'app-contact-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Floating Contact Widget -->
    <div class="widget-container">
      <!-- Popup Message -->
      <div *ngIf="showPopup && !isOpen" class="popup-message">
        <span>Talk to us today!</span>
      </div>

      <!-- Chat Bubble Icon Button -->
      <button
        *ngIf="!isOpen"
        (click)="toggleWidget()"
        class="bubble-button"
        aria-label="Open contact widget"
      >
        <svg class="chat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
      </button>

      <!-- Chat Widget Panel -->
      <div *ngIf="isOpen" class="widget-panel">
        <!-- Header -->
        <div class="widget-header">
          <div>
            <h3 class="widget-title">Contact Us</h3>
            <p class="widget-subtitle">We'd love to hear from you</p>
          </div>
          <button
            (click)="toggleWidget()"
            class="close-button"
            aria-label="Close contact widget"
          >
            <svg class="close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Content Area -->
        <div class="widget-content">
          <!-- Success Message -->
          <div *ngIf="submitSuccess" class="success-message">
            <p>Thank you for reaching out! We'll get back to you soon.</p>
          </div>

          <!-- Error Message -->
          <div *ngIf="submitError" class="error-message">
            <p>{{ submitError }}</p>
          </div>

          <!-- Form -->
          <form *ngIf="!submitSuccess" (ngSubmit)="onSubmit()" #contactForm="ngForm" class="contact-form">
            <!-- Name Field -->
            <div class="form-group">
              <label class="form-label">Name</label>
              <input
                type="text"
                [(ngModel)]="formData.name"
                name="name"
                required
                placeholder="Your name"
                class="form-input"
              />
            </div>

            <!-- Email Field -->
            <div class="form-group">
              <label class="form-label">Email</label>
              <input
                type="email"
                [(ngModel)]="formData.email"
                name="email"
                required
                placeholder="your@email.com"
                class="form-input"
              />
            </div>

            <!-- Subject Field -->
            <div class="form-group">
              <label class="form-label">Subject</label>
              <select
                [(ngModel)]="formData.subject"
                name="subject"
                class="form-input"
              >
                <option value="">Select a topic</option>
                <option value="general">General Inquiry</option>
                <option value="support">Technical Support</option>
                <option value="feature">Feature Request</option>
                <option value="billing">Billing Question</option>
                <option value="other">Other</option>
              </select>
            </div>

            <!-- Message Field -->
            <div class="form-group">
              <label class="form-label">Message</label>
              <textarea
                [(ngModel)]="formData.message"
                name="message"
                required
                placeholder="Tell us more..."
                rows="4"
                class="form-input form-textarea"
              ></textarea>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              [disabled]="isSubmitting || !contactForm.valid"
              class="submit-button"
              [class.disabled]="isSubmitting || !contactForm.valid"
            >
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>

          <!-- Quick Links -->
          <div *ngIf="!submitSuccess" class="quick-links">
            <p class="quick-links-title">Quick Links</p>
            <div class="links-container">
              <a
                href="mailto:support@mymenu.ai"
                class="quick-link"
              >
                📧 Email: support&#64;mymenu.ai
              </a>
              <a
                href="https://mymenu.ai"
                target="_blank"
                rel="noopener noreferrer"
                class="quick-link"
              >
                🌐 Visit Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .widget-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      font-family: sans-serif;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 12px;
    }

    .popup-message {
      background: white;
      color: #2563eb;
      padding: 10px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: popupSlide 0.4s ease-out;
      white-space: nowrap;
    }

    .bubble-button {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: linear-gradient(to right, #2563eb, #4f46e5);
      color: white;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .bubble-button:hover {
      box-shadow: 0 6px 20px rgba(0,0,0,0.25);
    }

    .chat-icon {
      width: 24px;
      height: 24px;
    }

    .widget-panel {
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.2);
      width: 384px;
      max-width: calc(100vw - 48px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border: 1px solid #e5e7eb;
      animation: slideUp 0.3s ease-out;
    }

    .widget-header {
      background: linear-gradient(to right, #2563eb, #4f46e5);
      color: white;
      padding: 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .widget-title {
      font-weight: bold;
      font-size: 18px;
      margin: 0 0 4px 0;
    }

    .widget-subtitle {
      font-size: 14px;
      color: rgba(255,255,255,0.8);
      margin: 0;
    }

    .close-button {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
      border-radius: 4px;
    }

    .close-button:hover {
      background: rgba(255,255,255,0.1);
    }

    .close-icon {
      width: 20px;
      height: 20px;
    }

    .widget-content {
      padding: 20px;
      overflow-y: auto;
      max-height: 384px;
    }

    .success-message {
      background: #f0fdf4;
      border: 1px solid #86efac;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 16px;
    }

    .success-message p {
      color: #166534;
      font-weight: 500;
      margin: 0;
    }

    .error-message {
      background: #fef2f2;
      border: 1px solid #fca5a5;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 16px;
    }

    .error-message p {
      color: #991b1b;
      font-size: 14px;
      margin: 0;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-label {
      display: block;
      font-size: 14px;
      font-weight: 500;
      color: #374151;
      margin-bottom: 4px;
    }

    .form-input {
      padding: 8px 12px;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.2s;
      font-family: inherit;
    }

    .form-input:focus {
      outline: none;
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.5);
      border-color: #2563eb;
    }

    .form-textarea {
      resize: none;
      min-height: 100px;
    }

    .submit-button {
      width: 100%;
      background: linear-gradient(to right, #2563eb, #4f46e5);
      color: white;
      font-weight: 500;
      padding: 10px 16px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      opacity: 1;
    }

    .submit-button:hover:not(.disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }

    .submit-button.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quick-links {
      border-top: 1px solid #e5e7eb;
      margin-top: 16px;
      padding-top: 16px;
    }

    .quick-links-title {
      font-size: 12px;
      color: #4b5563;
      margin: 0 0 12px 0;
      font-weight: 500;
    }

    .links-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .quick-link {
      font-size: 14px;
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s;
    }

    .quick-link:hover {
      color: #1d4ed8;
    }

    @keyframes slideUp {
      from {
        transform: translateY(20px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    @keyframes popupSlide {
      from {
        transform: translateX(20px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `]
})
export class ContactWidgetComponent implements OnInit {
  isOpen = false;
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';
  showPopup = true;

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      window.addEventListener('scroll', () => this.onScroll());
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (window.scrollY > 100) {
      this.showPopup = false;
    }
  }

  toggleWidget(): void {
    this.isOpen = !this.isOpen;
    this.submitSuccess = false;
    this.submitError = '';
    this.showPopup = false;
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      this.submitError = 'Please fill in all required fields';
      return;
    }

    this.isSubmitting = true;
    this.submitError = '';

    const payload = {
      name: this.formData.name,
      email: this.formData.email,
      subject: this.formData.subject || 'Contact Widget Message',
      message: this.formData.message
    };

    this.http
      .post(`${AppEnv.API_BASE_URL}/contact`, payload)
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.submitSuccess = true;
          this.resetForm();
          setTimeout(() => {
            this.toggleWidget();
          }, 3000);
        },
        error: (error) => {
          this.isSubmitting = false;
          this.submitError =
            error?.error?.message ||
            'Failed to send message. Please try again or email us directly.';
          console.error('Contact form error:', error);
        }
      });
  }

  private resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
