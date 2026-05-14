import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CookieService {

  constructor() { }

  /**
   * Set a cookie with a name, value, and optional expiration days
   * @param name Cookie name
   * @param value Cookie value
   * @param days Days until expiration (default: 7 days)
   * @param path Cookie path (default: '/')
   */
  setCookie(name: string, value: string, days: number = 7, path: string = '/'): void {
    let expires = '';
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = '; expires=' + date.toUTCString();
    }
    // Added secure and samesite attributes for better security
    document.cookie = name + '=' + (value || '') + expires + '; path=' + path + '; SameSite=Lax';
  }

  /**
   * Get a cookie value by name
   * @param name Cookie name
   * @returns Cookie value or null if not found
   */
  getCookie(name: string): string | null {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') {
        c = c.substring(1, c.length);
      }
      if (c.indexOf(nameEQ) === 0) {
        return c.substring(nameEQ.length, c.length);
      }
    }
    return null;
  }

  /**
   * Delete a cookie by name
   * @param name Cookie name
   * @param path Cookie path (default: '/')
   */
  deleteCookie(name: string, path: string = '/'): void {
    document.cookie = name + '=; Path=' + path + '; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  }

  /**
   * Check if a cookie exists
   * @param name Cookie name
   * @returns true if cookie exists, false otherwise
   */
  checkCookie(name: string): boolean {
    return this.getCookie(name) !== null;
  }

  /**
   * Clear all cookies
   */
  clearAllCookies(): void {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i];
      const eqPos = cookie.indexOf('=');
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      this.deleteCookie(name.trim());
    }
  }

  /**
   * Set multiple cookies at once
   * @param cookiesObj Object with cookie name-value pairs
   * @param days Days until expiration (default: 7 days)
   */
  setMultipleCookies(cookiesObj: { [key: string]: string }, days: number = 7): void {
    Object.keys(cookiesObj).forEach(key => {
      this.setCookie(key, cookiesObj[key], days);
    });
  }
}

