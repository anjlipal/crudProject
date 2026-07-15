import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crudProject');

  countries =[
    "India",
    "USA",
    "UK"
  ]

  states: string[]=[];
  countryStates: any = {
    India: ['delhi','karanataka'],
    USA:['newyork','texas'],
    UK:['london','abc']
  }

   userForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    email: new FormControl('' , [Validators.required, Validators.email]),
    phoneNum: new FormControl('' , Validators.required),
    dob: new FormControl('' , Validators.required),
    gender: new FormControl('' , Validators.required),
    age: new FormControl('' , [Validators.required, Validators.min(1), Validators.max(100)]),
    country: new FormControl('' , Validators.required),
    state: new FormControl('' , Validators.required)


   })

   constructor(){
    this.userForm.get('country')?.valueChanges.subscribe(country =>{
      this.states = this.countryStates[country || ''] || [];

      this.userForm.get('state')?.setValue('');
    })
   }
   onSubmit(){
    this.userForm.markAllAsTouched();
    console.log(this.userForm.value)
   }
}
