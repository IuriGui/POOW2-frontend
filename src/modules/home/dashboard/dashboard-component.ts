import {ChangeDetectorRef, Component} from '@angular/core';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../../core/service/auth-service';
import {UserService} from '../../../core/service/user-service';
import {Usuario} from '../../../core/models/usuario';
import {MatIcon} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';
import {AddExperienciaComponent} from '../../auxiliares/modais/add-experiencia-component/add-experiencia-component';
import {MatDialog} from '@angular/material/dialog';
import {AddOportunidadeComponent} from '../../auxiliares/modais/add-oportunidade-component/add-oportunidade-component';
import {OportunidadeService} from '../../../core/service/oportunidade-service';
import {Oportunidade} from '../../../core/models/oportunidade';
import {Perfil} from '../../../core/models/perfil';
import {ConfirmDialogComponent} from '../../auxiliares/geral/confirm-dialog-component/confirm-dialog-component';

import {MatPaginator} from '@angular/material/paginator';
import {AddEnderecoComponent} from '../../auxiliares/modais/add-endereco-component/add-endereco-component';
import {MatCheckbox} from '@angular/material/checkbox';
import {DecimalPipe} from '@angular/common';
import {CandidateService} from '../../../core/service/candidate-service';

@Component({
  selector: 'app-dashboard',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardActions,
    MatCardContent,
    RouterLink,
    MatIcon,
    MatButton,
    MatPaginator,
    MatCheckbox,
    DecimalPipe,
    RouterLink

  ],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent {

  constructor(private router: Router, private auth: AuthService, private userService: UserService, private dialog: MatDialog, private opService : OportunidadeService, private cService : CandidateService) {
  }

  userFromToken: Usuario | null = null
  oportunidades: Oportunidade[] = [];

  ngOnInit() {
    const raw = localStorage.getItem('auth_user');

    this.userFromToken = raw ? JSON.parse(raw) : null;


    if (this.userFromToken?.cid) {
      this.opService.getMyOportunidades().subscribe({
        next: res => {
          this.oportunidades = res;
          this.updatePaginatedData();
          console.log('Oportunidades carregadas:', res);
        },
        error: err => {
          console.error('Erro ao buscar oportunidades:', err);
        }
      });
    } else{
      this.opService.getOportunidades().subscribe({
        next: res => {
          this.oportunidades = res;
          this.updatePaginatedData();
          console.log('Oportunidades carregadas:', res);
        },
        error: err => {
          console.error('Erro ao buscar oportunidades:', err);
        }
      });
    }
  }

  createOportunidade(){
    const dialogRef  = this.dialog.open(AddOportunidadeComponent, {
      width: '1000px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadOportunidades();
      }
    });
  }

  deleteOportunidade(id : any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Excluir Oportunidade',
        message: 'Tem certeza que deseja excluir esta vaga?'
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.opService.deleteOportunidade(id).subscribe({
          next: () => {
            this.oportunidades = this.oportunidades.filter(o => o.id !== id);
            this.updatePaginatedData();
          },
          error: err => console.error(err)
        });
      }
    });
  }

  paginated: Oportunidade[] = [];

  pageSize = 2;
  currentPage = 0;

  updatePaginatedData() {
    const start = this.currentPage * this.pageSize;
    const end = start + this.pageSize;
    this.paginated = this.oportunidades?.slice(start, end) || []
  }

  onPageChange(event: any) {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.updatePaginatedData();
  }


  updateOportunidade(op : any) {
    const dialogRef = this.dialog.open(AddOportunidadeComponent, {
      width: '500px'
    });

    dialogRef.componentInstance.loadOpForEdit(op);

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'updated') {
        this.reloadOportunidades();
      }
    });
  }

  reloadOportunidades() {
    this.opService.getMyOportunidades().subscribe({
      next: (res) => {
        this.oportunidades = res;
        this.updatePaginatedData();
      },
      error: (err) => console.error(err)
    });

  }

  inscrever(id : any){
    this.cService.inscrever(id).subscribe({
      next: res =>{
        console.log(res)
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


  verDetalhes(job: any) {
    this.router.navigate(['/home/oportunidade', job.id]);
  }
}
