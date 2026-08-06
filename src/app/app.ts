import { Component, signal } from '@angular/core';
import { RegistrationFormComponent } from './registration-form/registration-form';

@Component({
  selector: 'app-root',
  imports: [RegistrationFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-forms-practice');
}
