import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
         stroke-linecap="round" stroke-linejoin="round" class="app-icon">
      @switch (name) {
      @case ('search') {
          <circle cx="13" cy="11" r="8" />
          <line x1="3" y1="21" x2="7.35" y2="16.65" />
        }
        @case ('check-box') {
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <polyline points="9 11 12 14 22 4" />
        }
        @case ('checklist') {
          <path d="m3 17 2 2 4-4" />
          <path d="m3 7 2 2 4-4" />
          <path d="M13 6h8" />
          <path d="M13 12h8" />
          <path d="M13 18h8" />
        }
        @case ('speedometer') {
          <path d="m12 14 4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        }
        @case ('plane') {
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        }
        @case ('home') {
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        }
      }
    </svg>
  `,
  styles: [`
    .app-icon {
      width: 1.1em;
      height: 1.1em;
      vertical-align: -0.15em;
      display: inline-block;
    }
  `]
})
export class IconComponent {
  @Input({ required: true }) name!: 'search' | 'check-box' | 'checklist' | 'speedometer' |'plane'|'home';
}
