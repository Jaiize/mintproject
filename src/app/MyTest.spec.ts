import { TestBed } from "@angular/core/testing";
import { Arithmetic } from "./MyTest";

describe('MyTest', () => {
    // Not tested yet
    /*let holder: Arithmetic
    beforeEach(() => {
        TestBed.configureTestingModule({});
        holder = TestBed.inject(Arithmetic);
    })
    it('Should be created', () => {
        expect(holder).toBeTruthy();
    })*/
    //
        
    const holder = new Arithmetic();
    it('Should add 2 numbers', () => {
        expect(holder.addition(4, 8)).toBe(12)
    }),
    
    it('Should multiply 2 numbers', () => {
        expect(holder.multiplication(4, 4)).toBe(16)
    }),
    
    it('Should subtract 2 numbers', () => {
        expect(holder.subtraction(12, 8)).toBe(4)
    }),
    
    it('Should divide 2 numbers', () => {
        expect(holder.division(15, 3)).toBe(5)
    })
});