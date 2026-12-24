import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = environment.apiBaseUrl;
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  /**
   * Login API
   */
  login(email: any, password: any): Observable<any> {
    const url = `${this.baseUrl}/admin/dashboard/login`;
    const body = { email, password };
    return this.http.post<any>(url, body, this.httpOptions).pipe(
      tap((response: any) => {
        if (response.success && response.data) {
          this.setUserData(response.data);
          this.isLoggedInSubject.next(true);
        }
      }),
    );
  }

  /**
   * Store user data in localStorage
   */
  setUserData(data: any) {
    localStorage.setItem('user_id', data.id?.toString() || '');
    localStorage.setItem('username', data.username || '');
    localStorage.setItem('email', data.email || '');
    localStorage.setItem('full_name', data.full_name || '');
    localStorage.setItem('role', data.role || '');
    localStorage.setItem('restaurant_id', data.restaurant_id?.toString() || '');
    localStorage.setItem('unique_id', data.unique_id || '');
    localStorage.setItem('is_logged_in', 'true');
  }

  /**
   * Get user data from localStorage
   */
  getUserData(): any {
    return {
      id: localStorage.getItem('user_id'),
      username: localStorage.getItem('username'),
      email: localStorage.getItem('email'),
      full_name: localStorage.getItem('full_name'),
      role: localStorage.getItem('role'),
      restaurant_id: localStorage.getItem('restaurant_id'),
      unique_id: localStorage.getItem('unique_id'),
    };
  }

  /**
   * Get restaurant ID from localStorage
   */
  getRestaurantId(): any {
    return localStorage.getItem('restaurant_id') || environment.restaurantId;
  }

  /**
   * Check if user has token/is logged in
   */
  hasToken(): boolean {
    return localStorage.getItem('is_logged_in') === 'true';
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.hasToken();
  }

  /**
   * Logout - clear all stored data and redirect to login
   */
  logout() {
    // Clear all user data from localStorage
    localStorage.removeItem('user_id');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('full_name');
    localStorage.removeItem('role');
    localStorage.removeItem('restaurant_id');
    localStorage.removeItem('unique_id');
    localStorage.removeItem('is_logged_in');

    // Update logged in state
    this.isLoggedInSubject.next(false);

    // Navigate to login page
    this.router.navigate(['/login']);
  }
}
