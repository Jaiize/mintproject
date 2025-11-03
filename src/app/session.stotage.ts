import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class GlobalSessionStorage {
    private sessionStore!: Storage

    constructor(){
        if(typeof window !== 'undefined'){
            this.sessionStore = window.sessionStorage;
        }
    }

    set(key: string, value: string){
        this.sessionStore.setItem(key, value);
    }

    getLen(): number{
        return this.sessionStore.length
    }

    get(key: string): string | null {
        return this.sessionStore.getItem(key);
    }

    remove(key: string){
        this.sessionStore.removeItem(key);
    }

    clear(){
        this.sessionStore.clear();
    }
}