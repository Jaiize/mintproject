import { APP_INITIALIZER, ApplicationConfig, ErrorHandler } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { masterAppConfig, theAppConfig } from './AppConfig/appconfig.service';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ErrorInterceptor, requestInterceptor } from './request.interceptor';
import { InitialiseService } from './initialise.service';
import { provideAnimations } from '@angular/platform-browser/animations';
import { testConfigToken } from './Services/testConfig.service';
import { GlobalErrorHandler } from './GlobalErrorHandler.service';
import { EmailvalidatorDirective } from './emailvalidator/emailvalidator.directive';


function servFactory(initServ: InitialiseService){
  return () => initServ.initService();
}


export const appConfig: ApplicationConfig = {
  providers: [
    // provideRouter(cabinRoutes),
    provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration: 'disabled'})),
    provideClientHydration(),
    provideHttpClient(withFetch(),),
    EmailvalidatorDirective,
    {
      provide: masterAppConfig,
      useValue: theAppConfig,
    },

    {
      provide: testConfigToken,
      useValue: {title: 'Poster'}
    },
        
    {
      provide: APP_INITIALIZER,
      useFactory: servFactory,
      deps: [InitialiseService],
      multi: true
    },

    {
      provide: ErrorHandler,
      useClass: GlobalErrorHandler
    },

    
    provideHttpClient(withInterceptors([requestInterceptor, ErrorInterceptor])),


    provideAnimations(),

  ]
};