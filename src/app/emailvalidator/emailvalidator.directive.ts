import { Directive, ViewChild } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';
import { LoginComponent } from '../login/login.component';

@Directive({
  selector: '[askEmailvalidator]',
  standalone: true,
  providers: [{
    provide: NG_VALIDATORS, 
    useExisting: EmailvalidatorDirective, 
    multi: true,
  }]
})

export class EmailvalidatorDirective implements Validator {

  @ViewChild(LoginComponent) loginComp!: LoginComponent

  constructor() { }

  validate(control: AbstractControl<string>): ValidationErrors | null {
    const forValue = control.value as string;
    if(forValue.includes('test')){
      return {
        invalidEmail: true
      }
    }
    return null;
    
  }

}
