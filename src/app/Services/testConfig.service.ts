import { InjectionToken } from "@angular/core";
import { testConfig } from "./testConfig";

export const testConfigToken = new InjectionToken<testConfig>('test.config')