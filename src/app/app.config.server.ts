//import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
//import { provideServerRendering } from '@angular/platform-server';
//import { provideServerRoutesConfig } from '@angular/ssr';
//import { appConfig } from './app.config';
//import { serverRoutes } from './app.routes.server';



//const serverConfig: ApplicationConfig = {
//  providers: [
//    provideServerRendering(),
//    provideServerRoutesConfig(serverRoutes)
//  ]
//};

//export const config = mergeApplicationConfig(appConfig, serverConfig);


import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';  // Ensure this is correctly configured

// Define the server-side configuration
const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    // Server-side routing (if needed) should be handled in a different manner
    // For example, Angular Universal might handle routing automatically.
  ]
};

// Merge server configuration with existing app config
export const config = mergeApplicationConfig(appConfig, serverConfig);
