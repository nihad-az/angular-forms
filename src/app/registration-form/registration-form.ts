import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';

import { passwordStrengthValidator } from '../validators/password-strength.validator';
import { passwordMatchValidator } from '../validators/password-match.validator';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './registration-form.html',
  styleUrl: './registration-form.scss',
})
export class RegistrationFormComponent {
  private fb = inject(FormBuilder);

  countries = ['Azerbaijan', 'Turkey', 'Germany', 'France', 'United Kingdom', 'United States'];

  registrationForm = this.fb.group(
    {
      firstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],

      lastName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],

      email: ['', [Validators.required, Validators.email]],

      age: [null, [Validators.required, Validators.min(18), Validators.max(100)]],

      password: ['', [Validators.required, Validators.minLength(8), passwordStrengthValidator()]],

      confirmPassword: ['', Validators.required],

      country: ['', Validators.required],

      gender: ['', Validators.required],

      bio: ['', Validators.maxLength(200)],

      terms: [false, Validators.requiredTrue],
    },
    {
      validators: passwordMatchValidator(),
    },
  );

  get firstName() {
    return this.registrationForm.get('firstName');
  }

  get lastName() {
    return this.registrationForm.get('lastName');
  }

  get email() {
    return this.registrationForm.get('email');
  }

  get age() {
    return this.registrationForm.get('age');
  }

  get password() {
    return this.registrationForm.get('password');
  }

  get confirmPassword() {
    return this.registrationForm.get('confirmPassword');
  }

  get country() {
    return this.registrationForm.get('country');
  }

  get gender() {
    return this.registrationForm.get('gender');
  }

  get bio() {
    return this.registrationForm.get('bio');
  }

  get terms() {
    return this.registrationForm.get('terms');
  }

  onSubmit() {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();

      return;
    }

    console.log(this.registrationForm.value);

    alert('Registration Successful!');

    this.resetForm();
  }

  resetForm() {
    this.registrationForm.reset({
      firstName: '',
      lastName: '',
      email: '',
      age: null,
      password: '',
      confirmPassword: '',
      country: '',
      gender: '',
      bio: '',
      terms: false,
    });
  }
}
