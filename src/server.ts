//import {
//  AngularNodeAppEngine,
//  createNodeRequestHandler,
//  isMainModule,
//  writeResponseToNodeResponse,
//} from '@angular/ssr/node';
//import express from 'express';
//import { dirname, resolve } from 'node:path';
//import { fileURLToPath } from 'node:url';

//const serverDistFolder = dirname(fileURLToPath(import.meta.url));
//const browserDistFolder = resolve(serverDistFolder, '../browser');

//const app = express();
//const angularApp = new AngularNodeAppEngine();

///**
// * Example Express Rest API endpoints can be defined here.
// * Uncomment and define endpoints as necessary.
// *
// * Example:
// * ```ts
// * app.get('/api/**', (req, res) => {
// *   // Handle API request
// * });
// * ```
// */

///**
// * Serve static files from /browser
// */
//app.use(
//  express.static(browserDistFolder, {
//    maxAge: '1y',
//    index: false,
//    redirect: false,
//  }),
//);

///**
// * Handle all other requests by rendering the Angular application.
// */
//app.use('/**', (req, res, next) => {
//  angularApp
//    .handle(req)
//    .then((response) =>
//      response ? writeResponseToNodeResponse(response, res) : next(),
//    )
//    .catch(next);
//});

///**
// * Start the server if this module is the main entry point.
// * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
// */
//if (isMainModule(import.meta.url)) {
//  const port = process.env['PORT'] || 4000;
//  app.listen(port, () => {
//    console.log(`Node Express server listening on http://localhost:${port}`);
//  });
//}

///**
// * The request handler used by the Angular CLI (dev-server and during build).
// */
//export const reqHandler = createNodeRequestHandler(app);






import 'zone.js/node'; // Required for Zone.js to work in Node.js environment
import { ngExpressEngine } from '@nguniversal/express-engine';
import { join } from 'path';
import { enableProdMode } from '@angular/core';
import { AppComponent } from './app/app.component'; // Import your standalone AppComponent
import express from 'express'; // Import express

const app = express();
const PORT = process.env['PORT'] || 4000;

// Using ngExpressEngine for SSR
app.engine('html', ngExpressEngine({
  bootstrap: AppComponent // Directly bootstrap the standalone AppComponent
}));

app.set('view engine', 'html');
app.set('views', join(__dirname, 'browser')); // Location of the browser build output

// Serve static files from the 'browser' directory
app.get('*.*', express.static(join(__dirname, 'browser'), {
  maxAge: '1y'
}));

// Handle all other requests with Universal rendering
app.all('*', (req: any, res: any) => {
  res.render(join(__dirname, 'browser', 'index'), { req });
});

enableProdMode();

app.listen(PORT, () => {
  console.log(`Node server listening on http://localhost:${PORT}`);
});
