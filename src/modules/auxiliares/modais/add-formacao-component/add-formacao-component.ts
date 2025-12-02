import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {UserService} from '../../../../core/service/user-service';
import {MatDialogRef} from '@angular/material/dialog';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-add-formacao-component',
  imports: [
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatInput,
    MatButton,
    MatIcon
  ],
  templateUrl: './add-formacao-component.html',
  styleUrl: './add-formacao-component.css',
})
export class AddFormacaoComponent {

  academicForm: FormGroup
  editingAcadId : number | null = null;

  constructor(private fb: FormBuilder, private userService: UserService, private dialogRef: MatDialogRef<AddFormacaoComponent>) {
    this.academicForm = this.fb.group({
      institutionName: ['', [Validators.required]],
      courseName: ['', [Validators.required]],
      startDate:  ['', [Validators.required]],
      endDate: ['']
    })
  }

  loadAcadForEdit(acad : any){
    this.academicForm.setValue({
      institutionName: acad.institutionName,
      courseName: acad.courseName,
      startDate: acad.startDate,
      endDate: acad.endDate
    })

    this.editingAcadId = acad.id

  }

  protected submit(){
    let body = this.academicForm.value;

    if(this.editingAcadId){
      this.userService.updateAcad(this.editingAcadId, body).subscribe({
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
      this.userService.addFormacao(body).subscribe({
        next: (res) =>{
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
    }



  }


}
