import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact-information',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-information.html',
  styleUrl: './contact-information.css',
})
export class ContactInformation implements OnInit {
  private readonly _controlContainer = inject(ControlContainer);
  private readonly _router = inject(Router);
  public readonly _location = inject(Location);

  public formContactInformation!: FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  initForm(){
    this.formContactInformation = this._controlContainer.control?.get('contactInformation') as FormGroup;
  }

  previusStep(){
    this._location.back();
  }

  nextStep(){
    console.log('formContactInformation -->', this.formContactInformation.value);
    if(this.formContactInformation.invalid){
      return;
    }
    this._router.navigateByUrl('/customer-register/personal-information')
  }
}
