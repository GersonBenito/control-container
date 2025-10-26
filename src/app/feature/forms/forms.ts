import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-forms',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './forms.html',
  styleUrl: './forms.css',
})
export class Forms implements OnInit{
  private readonly _fb = inject(FormBuilder);
  public formCustomer: FormGroup = this._fb.group({});

  ngOnInit(): void {
     this.initForm(); 
  }

  initForm() {
    this.formCustomer = this._fb.group({
      indetityDocument: this._fb.group({
        documentNumber: ['', [Validators.required]]
      }),
      contactInformation: this._fb.group({
        email: ['', [Validators.required]],
        phone: ['', [Validators.required]]
      }),
      personalInformation: this._fb.group({
        address: ['', [Validators.required]],
        meritalStatus: ['', [Validators.required]]
      })
    })
  }
}
