////import { RenderMode, ServerRoute } from '@angular/ssr';
//import { renderModule } from '@angular/platform-server';  // Correct SSR import


//export const serverRoutes: ServerRoute[] = [
//  {
//    path: '**',
//    renderMode: RenderMode.Prerender
//  }
//];

import { renderModule } from '@angular/platform-server'; // Correct SSR import

// You no longer need to use RenderMode and ServerRoute in Angular 18 SSR
export const serverRoutes = [
  {
    path: '**',  // This is a catch-all route
    // Angular 18 SSR uses renderModule directly for prerendering
    renderModule: renderModule  // Use renderModule for SSR rendering
  }
];

