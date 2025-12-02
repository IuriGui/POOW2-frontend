import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatError, MatFormField, MatLabel} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatDialogRef} from '@angular/material/dialog';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatExpansionModule} from '@angular/material/expansion';
import {OportunidadeService} from '../../../../core/service/oportunidade-service';
import {AreaService} from '../../../../core/service/area-service';
import {AreaDeTrabalho} from '../../../../core/models/areaDeTrabalho';
import {MatOption, MatSelect} from '@angular/material/select';

@Component({
  selector: 'app-add-oportunidade-component',
  imports: [
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatInput,
    MatButton,
    MatIcon,
    MatError,
    MatCheckbox,
    MatExpansionModule,
    MatSelect,
    MatOption
  ],
  templateUrl: './add-oportunidade-component.html',
  styleUrl: './add-oportunidade-component.css',
})
export class AddOportunidadeComponent {

  jobForm: FormGroup;
  editingOpId : number | null = null;
  areas : AreaDeTrabalho[] | null = null;
  editingAreaId: number | null = null;

  ngOnInit(){
    this.jb.getAllAreas().subscribe({
      next: res =>{
        console.log("pegamo eles")
        console.log(res)
        this.areas = res;
        if (this.editingAreaId !== null) {
          this.jobForm.patchValue({ jobAreaId: this.editingAreaId });
        }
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

  constructor(private fb: FormBuilder, private dialogRef: MatDialogRef<AddOportunidadeComponent>, private opService: OportunidadeService, private jb : AreaService) {
    this.jobForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      expiresAt: ['', Validators.required],
      isRemote: [false],
      workloadHours: [0, Validators.required],
      salary: [0, Validators.required],
      benefits: [''],
      requirements: [''],
      jobAreaId: [''],
      address: this.fb.group({
        zipCode: ['', Validators.required],
        stateCode: ['', Validators.required],
        city: ['', Validators.required],
        district: [''],
        street: ['', Validators.required],
        number: ['', Validators.required],
        complement: ['']
      })
    });



  }

  loadOpForEdit(op: any) {

    console.log(op)

    this.jobForm.patchValue({
      title: op.title,
      description: op.description,
      expiresAt: this.formatDate(op.expiresAt),
      isRemote: op.remote,
      workloadHours: op.workloadHours,
      salary: op.salary,
      benefits: op.benefits,
      requirements: op.requirements,
      jobAreaId: op.jobArea.id,
      address: {
        zipCode: op.address.zipCode,
        stateCode: op.address.stateCode,
        city: op.address.city,
        district: op.address.district,
        street: op.address.street,
        number: op.address.number,
        complement: op.address.complement
      }
    });

    console.log("arewriuae: " + op.jobArea.id)
    this.editingOpId = op.id;
  }


  protected submit(){
    let body = this.jobForm.value;
    const expires = this.jobForm.value.expiresAt;
    body.expiresAt = expires + "T00:00:00";
    if(this.editingOpId){
      this.opService.updateOportunidade(this.editingOpId, body).subscribe({
        next: res =>{
          console.log(res);
          this.dialogRef.close('updated')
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
      this.opService.addOportunidade(body).subscribe({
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

  formatDate(dateString: string): string {
    if (!dateString) return '';

    // Remove o horário (T00:00:00)
    const d = new Date(dateString);

    if (isNaN(d.getTime())) return '';

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

}
