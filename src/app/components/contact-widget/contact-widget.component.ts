import { Component, PLATFORM_ID, Inject } from '@angular/core';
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
    <div class="fixed bottom-6 left-6 z-[9999] font-sans">
      <!-- Chat Bubble Icon Button -->
      <button
        *ngIf="!isOpen"
        (click)="toggleWidget()"
        class="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Open contact widget"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
      </button>

      <!-- Chat Widget Panel -->
      <div
        *ngIf="isOpen"
        class="bg-white rounded-2xl shadow-2xl w-96 max-w-[calc(100vw-32px)] overflow-hidden flex flex-col border border-gray-200 animate-in slide-in-from-bottom-5 duration-300"
      >
        <!-- Header -->
        <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-5 flex justify-between items-center">
          <div>
            <h3 class="font-bold text-lg">Contact Us</h3>
            <p class="text-sm text-blue-100">We'd love to hear from you</p>
          </div>
          <button
            (click)="toggleWidget()"
            class="text-white hover:bg-blue-700 rounded-full p-1 transition-colors"
            aria-label="Close contact widget"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Content Area -->
        <div class="p-5 overflow-y-auto max-h-96">
          <!-- Success Message -->
          <div *ngIf="submitSuccess" class="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <p class="text-green-800 font-medium">Thank you for reaching out! We'll get back to you soon.</p>
          </div>

          <!-- Error Message -->
          <div *ngIf="submitError" class="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p class="text-red-800 text-sm">{{ submitError }}</p>
          </div>

          <!-- Form -->
          <form *ngIf="!submitSuccess" (ngSubmit)="onSubmit()" #contactForm="ngForm" class="space-y-4">
            <!-- Name Field -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                [(ngModel)]="formData.name"
                name="name"
                required
                placeholder="Your name"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <!-- Email Field -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                [(ngModel)]="formData.email"
                name="email"
                required
                placeholder="your@email.com"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <!-- Subject Field -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select
                [(ngModel)]="formData.subject"
                name="subject"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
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
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                [(ngModel)]="formData.message"
                name="message"
                required
                placeholder="Tell us more..."
                rows="4"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
              ></textarea>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              [disabled]="isSubmitting || !contactForm.valid"
              class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-2 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>

          <!-- Quick Links -->
          <div *ngIf="!submitSuccess" class="border-t border-gray-200 mt-4 pt-4">
            <p class="text-xs text-gray-600 mb-3 font-medium">Quick Links</p>
            <div class="space-y-2">
              <a
                href="mailto:support@mymenu.ai"
                class="block text-sm text-blue-600 hover:text-blue-700 font-medium transition"
              >
                📧 Email: support@mymenu.ai
              </a>
              <a
                href="https://mymenu.ai"
                target="_blank"
                rel="noopener noreferrer"
                class="block text-sm text-blue-600 hover:text-blue-700 font-medium transition"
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
    @keyframes slideInFromBottom {
      from {
        transform: translateY(20px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
    .animate-in {
      animation: slideInFromBottom 0.3s ease-out;
    }
  `]
})
export class ContactWidgetComponent {
  isOpen = false;
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';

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

  toggleWidget(): void {
    this.isOpen = !this.isOpen;
    this.submitSuccess = false;
    this.submitError = '';
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      this.submitError = 'Please fill in all required fields';
      return;
    }

    this.isSubmitting = true;
    this.submitError = '';

    // Send contact message to backend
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
          // Auto-close after 3 seconds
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
