import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
  private readonly _amILogged = signal(false);
  readonly amILogged = this._amILogged.asReadonly();

  login() {
    this._amILogged.set(true);
  }

  logout() {
    this._amILogged.set(false);
  }
}
