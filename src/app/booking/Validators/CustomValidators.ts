import { AbstractControl, FormGroup } from "@angular/forms";

export class CustomValidators {

    static validateName(control: AbstractControl){
        const theValue = control.value as string
        if(theValue.includes('test')){
            return {
                invalidName: true
            }
        }
        return null;
    }
    
    static valSpecialChar(char: string){
        return (control: AbstractControl) => {
            const theValue = control.value as string
            if(theValue.includes(char)){
                return { invalidSpecChar: true }
            }
            return null;
        }
    }

    static validateDate(control: FormGroup){
        const checkIn: any = new Date(control.get('checkinDate')?.value) 
        const checkOut: any = new Date(control.get('checkoutDate')?.value)
        const diffTime = checkOut - checkIn
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        // console.info(diffTime)
        // console.info(diffDays)
        if(diffDays <= 0){
            control.get('checkoutDate')?.setErrors({ invalidDate: true })
            return{ invalidDate: true }
        }
        return null;

    }


}