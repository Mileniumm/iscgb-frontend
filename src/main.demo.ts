import { bootstrapApplication } from '@angular/platform-browser';
import { appConfigDemo } from './app/app.config.demo';
import { App } from './app/app';

bootstrapApplication(App, appConfigDemo)
  .catch((err) => console.error(err));
