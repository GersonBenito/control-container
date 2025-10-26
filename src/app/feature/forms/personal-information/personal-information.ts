import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Customer } from '@feature/services/customer';

@Component({
  selector: 'app-personal-information',
  imports: [ReactiveFormsModule],
  templateUrl: './personal-information.html',
  styleUrl: './personal-information.css',
})
export class PersonalInformation implements OnInit {
  private readonly _controlContainer = inject(ControlContainer);
  private readonly _location = inject(Location);
  private readonly _customerService = inject(Customer);

  public formPersonalInformation!: FormGroup;

  ngOnInit(): void {
      this.initForm();
  }

  initForm(){
    this.formPersonalInformation = this._controlContainer.control?.get('personalInformation') as FormGroup;
  }

  previusStep(){
    this._location.back();
  }

  saveData(){
    console.log('formContactInformation -->', this.formPersonalInformation.value);
    console.log('form -->', this._controlContainer.value);
    if(this.formPersonalInformation.invalid){
      return;
    }

    this._customerService.setCustomer(this._controlContainer.value).subscribe({
      complete: () => {} // TODO: next step
    })
  }
}
