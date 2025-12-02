import {Component, signal} from '@angular/core';
import {MatStepperModule } from '@angular/material/stepper';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule, Form} from '@angular/forms';
import {MatFormField, MatFormFieldModule, MatLabel} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatRadioButton, MatRadioGroup} from '@angular/material/radio';
import {MatIcon} from '@angular/material/icon';
import {RegistrarService} from '../../../core/service/registrar-service';
import {Router} from '@angular/router';
import {NgxMaskDirective, NgxMaskPipe} from 'ngx-mask';

@Component({
  selector: 'app-registrar-component',
  imports: [
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioGroup,
    MatRadioButton,
    MatIcon,
    NgxMaskPipe,
    NgxMaskDirective
  ],
  templateUrl: './registrar-component.html',
  styleUrl: './registrar-component.css',
})

export class RegistrarComponent {

  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }


  objetivo: FormGroup;
  dadosPessoais: FormGroup;
  empresa: FormGroup;
  senha: FormGroup;

  constructor(private fb: FormBuilder, private reg: RegistrarService, private router: Router) {

    this.objetivo = this.fb.group({
      role: ['', Validators.required],
      email: ['', Validators.required]
    });

    this.dadosPessoais = this.fb.group({
      nome: ['', [Validators.required]],
      telefone: ['', [Validators.required,]],
      nascimento: [''],
      url: ['']
    });

    this.empresa = this.fb.group({
      nomeEmpresa: [''],
      telefoneEmpresa: [''],
      descricaoEmpresa: ['']

    })

    this.senha = this.fb.group({
      senha: ['']
    })

  }

  protected finish() {
    let role = this.objetivo.get('role')?.value == "candidato" ? "CANDIDATE" : "RECRUITER";

    let body: any = {
      email:this.objetivo.get('email')?.value,
      password: this.senha.get('senha')?.value,
      role: role
    }

    if(role == "CANDIDATE"){
      body = {
        ...body,
        candidateFullName: this.dadosPessoais.get('nome')?.value,
        birthDate: this.dadosPessoais.get('nascimento')?.value,
        resumeUrl: this.dadosPessoais.get('url')?.value,
        candidatePhone: this.dadosPessoais.get('telefone')?.value
      }

      this.reg.registrarCandidato(body).subscribe({
        next: (res) => {
          console.log("Salvando um candidato")
          //this.authService.setToken(response.token);
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.group("Erro na requisição");
          console.log("Status:", err.status);
          console.log("Mensagem:", err.message);
          console.log("Resposta do backend:", JSON.stringify(err.error, null, 2));
          console.groupEnd();
        }
      });
    } else{
      body = {
        ...body,
        recruiterFullName: this.dadosPessoais.get(`nome`)?.value,
        companyName: this.empresa.get(`nomeEmpresa`)?.value,
        companyPhone: this.empresa.get(`telefoneEmpresa`)?.value,
        companyDescription: this.empresa.get(`descricaoEmpresa`)?.value
      }
      this.reg.registrarRecrutador(body).subscribe({
        next: (res) => {
          console.log(res)
          //this.authService.setToken(response.token);
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.group("Erro na requisição");
          console.log("Status:", err.status);
          console.log("Mensagem:", err.message);
          console.log("Resposta do backend:", JSON.stringify(err.error, null, 2));
          console.groupEnd();
        }
      });
    }




  }
}
