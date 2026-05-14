# Cookie Session Implementation Guide

## Overview
This document describes the implementation of cookie-based session storage for user authentication data in the rvTrack Angular application. Previously, user data was stored in `sessionStorage`, but it has now been migrated to use browser cookies.

## What Changed

### 1. New Cookie Service Created
**File:** `angular/src/app/authentication/core/cookie.service.ts`

A new `CookieService` has been created to handle all cookie operations throughout the application. This service provides the following methods:

- `setCookie(name, value, days, path)` - Set a cookie with expiration
- `getCookie(name)` - Retrieve a cookie value
- `deleteCookie(name, path)` - Delete a specific cookie
- `checkCookie(name)` - Check if a cookie exists
- `clearAllCookies()` - Clear all cookies
- `setMultipleCookies(cookiesObj, days)` - Set multiple cookies at once

### 2. Login Component Updated
**File:** `angular/src/app/authentication/login/login.component.ts`

**Changes:**
- Imported and injected `CookieService`
- Replaced all `sessionStorage.setItem()` calls with `cookieService.setCookie()` calls
- User data is now stored in cookies with 7-day expiration

**Cookies Set on Login:**
- `token` - Authentication token
- `username` - User's username
- `type` - User type/role
- `iduser` - User ID
- `balance` - User balance
- `plan` - User plan
- `idparent` - Parent user ID
- `idaccount` - Account ID
- `profile_image` - Profile image path

### 3. JWT Interceptor Updated
**File:** `angular/src/app/authentication/interceptor/interceptor.ts`

**Changes:**
- Imported and injected `CookieService`
- Now reads authentication token from cookies instead of sessionStorage
- Automatically attaches token to HTTP requests

### 4. Auth Guard Updated
**File:** `angular/src/app/authentication/core/guard/auth.guard.ts`

**Changes:**
- Imported and injected `CookieService`
- Now checks for authentication token in cookies
- Redirects to login if token is not found in cookies

### 5. Navbar Component Updated
**File:** `angular/src/app/views/layout/navbar/navbar.component.ts`

**Changes:**
- Imported and injected `CookieService`
- Reads `iduser` and `token` from cookies in constructor
- `onLogout()` method now deletes all authentication cookies

### 6. Sidebar Component Updated
**File:** `angular/src/app/views/layout/sidebar/sidebar.component.ts`

**Changes:**
- Imported and injected `CookieService`
- Reads `token` and `iduser` from cookies
- `onLogout()` method now deletes all authentication cookies

### 7. Profile Component Updated
**File:** `angular/src/app/profile/user-profile/user-profile.component.ts`

**Changes:**
- Imported and injected `CookieService`
- Reads `type` (user type) from cookies in constructor

### 8. Team Member Component Updated
**File:** `angular/src/app/team-member/member/member.component.ts`

**Changes:**
- Imported and injected `CookieService`
- Reads `type` (user type) from cookies in constructor

## Benefits of Cookie-Based Sessions

1. **Persistence:** Cookies can persist across browser sessions (unlike sessionStorage)
2. **Expiration Control:** Cookies have built-in expiration dates (set to 7 days)
3. **Automatic Cleanup:** Cookies automatically expire after the set period
4. **Cross-Tab Support:** Cookies are shared across all tabs of the same domain
5. **Security:** Cookies include SameSite=Lax attribute for CSRF protection

## Security Considerations

1. **Cookie Expiration:** All authentication cookies are set to expire after 7 days
2. **SameSite Attribute:** Cookies are set with `SameSite=Lax` to prevent CSRF attacks
3. **Path Restriction:** Cookies are scoped to the root path (`/`)
4. **Logout Cleanup:** All authentication cookies are properly deleted on logout

## Usage Examples

### Setting a Cookie
```typescript
this.cookieService.setCookie('token', authToken, 7); // Expires in 7 days
```

### Getting a Cookie
```typescript
const token = this.cookieService.getCookie('token');
```

### Deleting a Cookie
```typescript
this.cookieService.deleteCookie('token');
```

### Setting Multiple Cookies
```typescript
this.cookieService.setMultipleCookies({
  'token': authToken,
  'username': userName,
  'type': userType
}, 7);
```

## Migration Notes

### SessionStorage vs Cookies
- **Before:** `sessionStorage.setItem('token', value)`
- **After:** `this.cookieService.setCookie('token', value, 7)`

- **Before:** `sessionStorage.getItem('token')`
- **After:** `this.cookieService.getCookie('token')`

- **Before:** `sessionStorage.clear()`
- **After:** `this.cookieService.clearAllCookies()`

## Testing

To verify the cookie implementation:

1. **Login:** Check browser DevTools → Application → Cookies to see stored cookies
2. **Navigation:** Verify authentication works across different routes
3. **Logout:** Verify all cookies are deleted after logout
4. **Expiration:** Cookies should automatically expire after 7 days

## Future Enhancements

Consider implementing the following in the future:

1. **HttpOnly Cookies:** Move to server-side cookie management with HttpOnly flag
2. **Secure Flag:** Add Secure flag for HTTPS-only cookie transmission
3. **Token Refresh:** Implement automatic token refresh before expiration
4. **Cookie Encryption:** Encrypt sensitive data before storing in cookies
5. **Remember Me:** Add option for longer expiration periods

## Files Modified

1. ✅ `angular/src/app/authentication/core/cookie.service.ts` (NEW)
2. ✅ `angular/src/app/authentication/login/login.component.ts`
3. ✅ `angular/src/app/authentication/interceptor/interceptor.ts`
4. ✅ `angular/src/app/authentication/core/guard/auth.guard.ts`
5. ✅ `angular/src/app/views/layout/navbar/navbar.component.ts`
6. ✅ `angular/src/app/views/layout/sidebar/sidebar.component.ts`
7. ✅ `angular/src/app/profile/user-profile/user-profile.component.ts`
8. ✅ `angular/src/app/team-member/member/member.component.ts`

## Backward Compatibility

Note: This implementation does NOT maintain backward compatibility with sessionStorage. Any existing sessions stored in sessionStorage will not be automatically migrated to cookies. Users will need to log in again after this update is deployed.

## Support

For questions or issues related to cookie session implementation, please refer to:
- Cookie Service implementation: `angular/src/app/authentication/core/cookie.service.ts`
- Login flow: `angular/src/app/authentication/login/login.component.ts`

