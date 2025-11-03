import { InjectionToken } from "@angular/core";
import { AppConfig } from "./appconfig.interface";
import { environment } from "../../environments/environment";

export const masterAppConfig = new InjectionToken<AppConfig>('app.config');

export const theAppConfig: AppConfig = {
    apiEndpoint: environment.apiEndpoint
}
