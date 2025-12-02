import {Component} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {UserService} from '../../../../core/service/user-service';
import {MatDialogRef} from '@angular/material/dialog';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {NgxMaskDirective, NgxMaskPipe} from 'ngx-mask';




@Component({
  selector: 'app-edit-info-pessoal-component',
  imports: [
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatInput,
    MatButton,
    MatIcon,
    NgxMaskPipe,
    NgxMaskDirective
  ],
  templateUrl: './edit-info-pessoal-component.html',
  styleUrl: './edit-info-pessoal-component.css',
})
export class EditInfoPessoalComponent {
  formGroup: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private dialogRef: MatDialogRef<EditInfoPessoalComponent>
  ) {
    this.formGroup = this.fb.group({
      fullName: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^\(\d{2}\) \d{4,5}-\d{4}$/)]],
      birthDate: ['', [Validators.required]],
    });

  }

  loadInfoForEdit(perfil : any){
    this.formGroup.setValue({
      fullName: perfil.fullName,
      phone: perfil.phone,
      birthDate: perfil.birthDate,
    })
  }

  protected submit() {
    let body = this.formGroup.value;

    this.userService.updateInfo(body).subscribe({
      next: (res) => {
        console.log(res);
        this.dialogRef.close('updated');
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
