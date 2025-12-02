import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {UserService} from '../../../../core/service/user-service';
import {MatDialogRef} from '@angular/material/dialog';


@Component({
  selector: 'app-add-endereco-component',
  imports: [
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatInput,
    MatButton,
    MatIcon

  ],
  templateUrl: './add-endereco-component.html',
  styleUrl: './add-endereco-component.css',
})
export class AddEnderecoComponent {

  addressForm!: FormGroup;
  editingAddressId: number | null = null;

  constructor(private fb: FormBuilder, private userService: UserService, private dialogRef: MatDialogRef<AddEnderecoComponent>) {
    this.addressForm = this.fb.group({
      street: ['', Validators.required],
      number: ['', Validators.required],
      district: ['', Validators.required],
      zipCode: ['', Validators.required],
      city: ['', Validators.required],
      stateCode: ['', Validators.required],
      complement: ['']
    })
  }

  loadAddressForEdit(address: any) {
    this.addressForm.setValue({
      street: address.street,
      number: address.number,
      district: address.district,
      zipCode: address.zipCode,
      city: address.city,
      stateCode: address.stateCode,
      complement: address.complement
    });

    this.editingAddressId = address.id;
  }


  protected submit() {
    const body = this.addressForm.value;
    if (this.editingAddressId) {
      // PUT - atualizar endereço existente
      this.userService.updateAddress(this.editingAddressId, body).subscribe({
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
    } else {
      this.userService.addAddress(body).subscribe({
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
}
