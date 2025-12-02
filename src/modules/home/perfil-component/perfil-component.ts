import { Component } from '@angular/core';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatIcon} from '@angular/material/icon';
import {Perfil} from '../../../core/models/perfil';
import {MatDivider, MatList, MatListItem} from '@angular/material/list';
import {DatePipe} from '@angular/common';
import {UserService} from '../../../core/service/user-service';
import {MatButton} from '@angular/material/button';
import {MatDialog} from '@angular/material/dialog';
import {AddEnderecoComponent} from '../../auxiliares/modais/add-endereco-component/add-endereco-component';
import {AddExperienciaComponent} from '../../auxiliares/modais/add-experiencia-component/add-experiencia-component';
import {of} from 'rxjs';
import {MatPaginator} from '@angular/material/paginator';
import {AddFormacaoComponent} from '../../auxiliares/modais/add-formacao-component/add-formacao-component';
import {
  EditInfoPessoalComponent
} from '../../auxiliares/modais/edit-info-pessoal-component/edit-info-pessoal-component';
import {Usuario} from '../../../core/models/usuario';
import {AuthService} from '../../../core/service/auth-service';


@Component({
  selector: 'app-perfil-component',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatFormField,
    MatLabel,
    MatIcon,
    MatListItem,
    DatePipe,
    MatList,
    MatButton,
    MatPaginator,
    MatDivider,
  ],
  templateUrl: './perfil-component.html',
  styleUrl: './perfil-component.css',
})
export class PerfilComponent {

  constructor(private userService: UserService, private dialog: MatDialog, private auth : AuthService) {
  }

  perfil: Perfil | null = null;
  userFromToken: Usuario | null = null;

  ngOnInit() {
    this.userFromToken = this.auth.getUserFromToken();

    this.userService.getProfile().subscribe({
      next: (res) => {
        console.log(res)
        this.perfil = res;
        this.updatePaginatedData();
      },
      error: (err) => {
        console.error("Erro ao buscar perfil:", err);
      }
    });
  }

  reloadProfile() {
    this.userService.getProfile().subscribe({
      next: (res) => {
        this.perfil = res;
        this.updatePaginatedData();
      },
      error: (err) => console.error(err)
    });
  }

  //Adicionar coisas

  addAddress() {
    const dialogRef =
    this.dialog.open(AddEnderecoComponent, {
      width: '450px',
      data: { perfil: this.perfil }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadProfile();
      }
    });
  }

  addExp(){
    const dialogRef  = this.dialog.open(AddExperienciaComponent, {
      width: '450px',
      data: { perfil: this.perfil }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadProfile();
      }
    });
  }

  addAcad(){
    const dialogRef  = this.dialog.open(AddFormacaoComponent, {
      width: '450px',
      data: { perfil: this.perfil }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadProfile();
      }
    });

  }




  //Excluir coisas
  excluirExp(id : any){
    this.userService.delExp(id).subscribe({
      next: (res) => {
        console.log("excluido")
        this.reloadProfile();
      },
      error: (err) => {
        console.error("Erro excluir:", err);
      }
    })
  }

  excluirAcad(idA :any){
    this.userService.delAcad(idA).subscribe({
      next: (res) => {
        console.log("excluido")
        this.reloadProfile();
      },
      error: (err) => {
        console.error("Erro excluir:", err);
      }
    })
  }

  excluirAddress(id: any) {
    this.userService.delAddress(id).subscribe({
      next: (res) => {
        console.log("excluido")
        this.reloadProfile();
      },
      error: (err) => {
        console.error("Erro excluir:", err);
      }
    })
  }

  //edita coisas
  editAddress(address: any) {
    const dialogRef = this.dialog.open(AddEnderecoComponent, {
      width: '500px'
    });

    dialogRef.componentInstance.loadAddressForEdit(address);

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadProfile();
      }
    });
  }

  editAcad(acad: any) {
    const dialogRef = this.dialog.open(AddFormacaoComponent, {
      width: '500px'
    });
    dialogRef.componentInstance.loadAcadForEdit(acad);
    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadProfile();
      }
    });

  }

  editarExp(exp : any){
    const dialogRef = this.dialog.open(AddExperienciaComponent, {
      width: '500px'
    });

    dialogRef.componentInstance.loadExpForEdit(exp);

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadProfile();
      }
    });
  }

  editProfile(perfil: any) {
    const dialogRef = this.dialog.open(EditInfoPessoalComponent, {
      width: '500px'
    });

    dialogRef.componentInstance.loadInfoForEdit(perfil);

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadProfile();
      }
    });
  }




  //pagination
  paginatedExperiences: Perfil['experiences'] = [];
  paginatedFormacoes: Perfil['academicHistory'] = [];


  expPageSize = 2;
  expCurrentPage = 0;


  acadPageSize = 2;
  acadCurrentPage = 0;




  updatePaginatedData() {
    if (!this.perfil) return;

    // EXPERIÊNCIAS
    const expStart = this.expCurrentPage * this.expPageSize;
    const expEnd = expStart + this.expPageSize;
    this.paginatedExperiences = this.perfil.experiences?.slice(expStart, expEnd) || [];

    // FORMAÇÕES
    const acadStart = this.acadCurrentPage * this.acadPageSize;
    const acadEnd = acadStart + this.acadPageSize;
    this.paginatedFormacoes = this.perfil.academicHistory?.slice(acadStart, acadEnd) || [];
  }


  onExpPageChange(event: any) {
    this.expPageSize = event.pageSize;
    this.expCurrentPage = event.pageIndex;
    this.updatePaginatedData();
  }

  onAcadPageChange(event: any) {
    this.acadPageSize = event.pageSize;
    this.acadCurrentPage = event.pageIndex;
    this.updatePaginatedData();
  }


  protected readonly of = of;



}
