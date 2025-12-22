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
    <div [style.position]="'fixed'" [style.bottom]="'24px'" [style.left]="'24px'" [style.zIndex]="'9999'" style="font-family: sans-serif;">
      <!-- Chat Bubble Icon Button -->
      <button
        *ngIf="!isOpen"
        (click)="toggleWidget()"
        style="width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(to right, #2563eb, #4f46e5); color: white; border: none; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;"
        (mouseenter)="$event.target.style.boxShadow='0 6px 20px rgba(0,0,0,0.25)'"
        (mouseleave)="$event.target.style.boxShadow='0 4px 12px rgba(0,0,0,0.15)'"
        aria-label="Open contact widget"
      >
        <svg style="width: 24px; height: 24px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
      </button>

      <!-- Chat Widget Panel -->
      <div
        *ngIf="isOpen"
        style="background: white; border-radius: 16px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); width: 384px; max-width: calc(100vw - 48px); overflow: hidden; display: flex; flex-direction: column; border: 1px solid #e5e7eb; animation: slideUp 0.3s ease-out;"
      >
        <!-- Header -->
        <div style="background: linear-gradient(to right, #2563eb, #4f46e5); color: white; padding: 20px; display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <h3 style="font-weight: bold; font-size: 18px; margin: 0 0 4px 0;">Contact Us</h3>
            <p style="font-size: 14px; color: rgba(255,255,255,0.8); margin: 0;">We'd love to hear from you</p>
          </div>
          <button
            (click)="toggleWidget()"
            style="background: none; border: none; color: white; cursor: pointer; padding: 4px; display: flex; align-items: center; justify-content: center; transition: background 0.2s;"
            (mouseenter)="$event.target.style.background='rgba(255,255,255,0.1)'"
            (mouseleave)="$event.target.style.background='none'"
            aria-label="Close contact widget"
          >
            <svg style="width: 20px; height: 20px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Content Area -->
        <div style="padding: 20px; overflow-y: auto; max-height: 384px;">
          <!-- Success Message -->
          <div *ngIf="submitSuccess" style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
            <p style="color: #166534; font-weight: 500; margin: 0;">Thank you for reaching out! We'll get back to you soon.</p>
          </div>

          <!-- Error Message -->
          <div *ngIf="submitError" style="background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
            <p style="color: #991b1b; font-size: 14px; margin: 0;">{{ submitError }}</p>
          </div>

          <!-- Form -->
          <form *ngIf="!submitSuccess" (ngSubmit)="onSubmit()" #contactForm="ngForm" style="display: flex; flex-direction: column; gap: 16px;">
            <!-- Name Field -->
            <div>
              <label style="display: block; font-size: 14px; font-weight: 500; color: #374151; margin-bottom: 4px;">Name</label>
              <input
                type="text"
                [(ngModel)]="formData.name"
                name="name"
                required
                placeholder="Your name"
                style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; transition: all 0.2s;"
                (focus)="$event.target.style.outline='none'; $event.target.style.boxShadow='0 0 0 2px rgba(37, 99, 235, 0.5)'"
                (blur)="$event.target.style.boxShadow='none'"
              />
            </div>

            <!-- Email Field -->
            <div>
              <label style="display: block; font-size: 14px; font-weight: 500; color: #374151; margin-bottom: 4px;">Email</label>
              <input
                type="email"
                [(ngModel)]="formData.email"
                name="email"
                required
                placeholder="your@email.com"
                style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; transition: all 0.2s;"
                (focus)="$event.target.style.outline='none'; $event.target.style.boxShadow='0 0 0 2px rgba(37, 99, 235, 0.5)'"
                (blur)="$event.target.style.boxShadow='none'"
              />
            </div>

            <!-- Subject Field -->
            <div>
              <label style="display: block; font-size: 14px; font-weight: 500; color: #374151; margin-bottom: 4px;">Subject</label>
              <select
                [(ngModel)]="formData.subject"
                name="subject"
                style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; transition: all 0.2s;"
                (focus)="$event.target.style.outline='none'; $event.target.style.boxShadow='0 0 0 2px rgba(37, 99, 235, 0.5)'"
                (blur)="$event.target.style.boxShadow='none'"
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
              <label style="display: block; font-size: 14px; font-weight: 500; color: #374151; margin-bottom: 4px;">Message</label>
              <textarea
                [(ngModel)]="formData.message"
                name="message"
                required
                placeholder="Tell us more..."
                rows="4"
                style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; transition: all 0.2s; resize: none;"
                (focus)="$event.target.style.outline='none'; $event.target.style.boxShadow='0 0 0 2px rgba(37, 99, 235, 0.5)'"
                (blur)="$event.target.style.boxShadow='none'"
              ></textarea>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              [disabled]="isSubmitting || !contactForm.valid"
              style="width: 100%; background: linear-gradient(to right, #2563eb, #4f46e5); color: white; font-weight: 500; padding: 10px 16px; border: none; border-radius: 8px; cursor: pointer; transition: all 0.2s; opacity: 1;"
              [style.opacity]="isSubmitting || !contactForm.valid ? '0.5' : '1'"
              [style.cursor]="isSubmitting || !contactForm.valid ? 'not-allowed' : 'pointer'"
            >
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>

          <!-- Quick Links -->
          <div *ngIf="!submitSuccess" style="border-top: 1px solid #e5e7eb; margin-top: 16px; padding-top: 16px;">
            <p style="font-size: 12px; color: #4b5563; margin-bottom: 12px; font-weight: 500;">Quick Links</p>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <a
                [href]="'mailto:support@mymenu.ai'"
                style="font-size: 14px; color: #2563eb; text-decoration: none; font-weight: 500; transition: color 0.2s;"
                (mouseenter)="$event.target.style.color='#1d4ed8'"
                (mouseleave)="$event.target.style.color='#2563eb'"
              >
                📧 Email: support&#64;mymenu.ai
              </a>
              <a
                href="https://mymenu.ai"
                target="_blank"
                rel="noopener noreferrer"
                style="font-size: 14px; color: #2563eb; text-decoration: none; font-weight: 500; transition: color 0.2s;"
                (mouseenter)="$event.target.style.color='#1d4ed8'"
                (mouseleave)="$event.target.style.color='#2563eb'"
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
