import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {UserService} from '../../../../core/service/user-service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add-experiencia-component',
  imports: [
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatInput,
    MatButton,
    MatIcon
  ],
  templateUrl: './add-experiencia-component.html',
  styleUrl: './add-experiencia-component.css',
})
export class AddExperienciaComponent {

  expForm: FormGroup
  editingExpId: number | null = null;


  constructor(private fb: FormBuilder, private userService: UserService, private dialogRef: MatDialogRef<AddExperienciaComponent>) {
    this.expForm = this.fb.group({
      jobTitle: ['', [Validators.required]],
      companyName: ['', [Validators.required]],
      startDate:  ['', [Validators.required]],
      endDate: ['']
    })
  }

   loadExpForEdit(exp : any){
    this.expForm.setValue({
      jobTitle: exp.jobTitle,
      companyName: exp.companyName,
      startDate: exp.startDate,
      endDate: exp.endDate
    })

    this.editingExpId = exp.id

  }



  protected  submit(){
    let body = this.expForm.value;

    if(this.editingExpId){
      this.userService.updateExperience(this.editingExpId, body).subscribe({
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
      })
    } else{
      this.userService.addExp(body).subscribe({
        next: (res) =>{
          console.log(res)
          this.dialogRef.close('updated');
        },
        error: (err) =>{
          console.group("Erro na requisição");
          console.log("Status:", err.status);
          console.log("Mensagem:", err.message);
          console.log("Resposta do backend:", JSON.stringify(err.error, null, 2));
          console.groupEnd();
        }
      })
    }


  }




}
