import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-start-request',
  imports: [ReactiveFormsModule],
  templateUrl: './start-request.html',
  styleUrl: './start-request.css',
})
export class StartRequest implements OnInit {
  private readonly _controlContainer = inject(ControlContainer);
  private readonly _router = inject(Router);

  public formIndetityDocument!: FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.formIndetityDocument = this._controlContainer.control?.get('indetityDocument') as FormGroup;
  }

  nextStep(){
    console.log('formIndetityDocument -->', this.formIndetityDocument.value)
    if(this.formIndetityDocument.invalid){
      return;
    }
    this._router.navigateByUrl('/customer-register/contact-information')
  }

}
