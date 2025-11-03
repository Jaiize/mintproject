import { Injectable, Inject } from '@angular/core';
import { testConfig } from './testConfig';
import { testConfigToken } from './testConfig.service';

@Injectable({
  // providedIn: 'any'
  providedIn: 'root'
})

export class ConfigService {

  constructor(@Inject(testConfigToken) private config: testConfig) {
    // console.log('Config Service ready...')
    // console.log(this.config)
    // console.log(this.config.title)
  }

}
