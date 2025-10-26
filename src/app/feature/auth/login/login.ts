import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '@feature/services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements  OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _authService = inject(Auth);
  private readonly _router = inject(Router);

  public formLogin: FormGroup = this._fb.group({});

  ngOnInit(): void {
    this.initForm();
  }

  initForm(){
    this.formLogin = this._fb.group({
      username: ['johnd', [Validators.required]],
      password: ['m38rmF$', [Validators.required]],
    })
  }

  onSubmit(){
    console.log(this.formLogin.value);
    if(this.formLogin.invalid){
      return;
    }
    this._authService.login(this.formLogin.value).subscribe({
      next: response => localStorage.setItem('token', response.token), // efectos practicos,
      complete: () => this._router.navigateByUrl('/home'),
    })
  }
}
