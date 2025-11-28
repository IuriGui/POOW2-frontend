import { Component } from '@angular/core';
import {MatStepperModule } from '@angular/material/stepper';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import {MatFormField, MatFormFieldModule, MatLabel} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatRadioButton, MatRadioGroup} from '@angular/material/radio';

@Component({
  selector: 'app-registrar-component',
  imports: [
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioGroup,
    MatRadioButton
  ],
  templateUrl: './registrar-component.html',
  styleUrl: './registrar-component.css',
})

export class RegistrarComponent {


  objetivo: FormGroup;
  dadosPessoais: FormGroup;

  constructor(private fb: FormBuilder) {

    this.objetivo = this.fb.group({
      role: ['', Validators.required],
      email: ['', Validators.required]
    });

    this.dadosPessoais = this.fb.group({
      nome: ['', [Validators.required]],
      telefone: ['', [Validators.required]],
      nascimento: [''],
      url: ['']
    });
  }

  finish() {
    console.log("Concluído!");
  }
}
