import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class LocalStorageService {
  private storage!: Storage;
  // private store!: Cache;
  // private Check!: CacheStorage;
  

  constructor() {
    if(typeof window !== 'undefined'){
      this.storage = window.localStorage
    }
  }

  getLen(): number {
    return this.storage.length
  }

  set(key: string, value: string): void {
    this.storage.setItem(key, value);
  }

  get(key: string): string | null {
    const seen = this.storage.getItem(key);
    return seen;
  }

  remove(key: string): void {
    this.storage.removeItem(key);
  }

  clear(): void {
    this.storage.clear();
  }
}
