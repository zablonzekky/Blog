import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <header class="app-header">
        <div class="brand">
          <span class="brand-mark">✍️</span>
          <div>
            <h1>Blog Studio</h1>
            <p>Write, manage, and publish your stories.</p>
          </div>
        </div>

        <nav class="app-nav">
          <a routerLink="/list" routerLinkActive="active">All Posts</a>
          <a routerLink="/insert" routerLinkActive="active">Create Post</a>
        </nav>
      </header>

      <main class="app-main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {}
