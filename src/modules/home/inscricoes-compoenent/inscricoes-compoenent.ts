import { Component } from '@angular/core';
import {Application} from '../../../core/models/application';
import {CandidateService} from '../../../core/service/candidate-service';
import {MatPaginator} from '@angular/material/paginator';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {RouterLink} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';
import {MatCheckbox} from '@angular/material/checkbox';
import {DatePipe, DecimalPipe} from '@angular/common';
import {Usuario} from '../../../core/models/usuario';
import {RecruiterService} from '../../../core/service/recruiter-service';
import {AuthService} from '../../../core/service/auth-service';
import { ActivatedRoute } from '@angular/router';



@Component({
  selector: 'app-inscricoes-compoenent',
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
    RouterLink,
    DatePipe,


  ],
  templateUrl: './inscricoes-compoenent.html',
  styleUrl: './inscricoes-compoenent.css',
})
export class InscricoesCompoenent {

  applications : Application[] | null = null;
  userFromToken: Usuario | null = null

  constructor(private candService : CandidateService, private recService : RecruiterService, private auth : AuthService,  private route: ActivatedRoute) {
  }


  ngOnInit(){

    this.userFromToken = this.auth.getUserFromToken();

    const vagaId = this.route.snapshot.paramMap.get("id");

    if (this.userFromToken?.cid && vagaId) {
      console.log("dsaihduhasfyugadoaospew")
      this.recService.getInscricoesVaga(vagaId).subscribe({
        next: res => {
          this.applications = res;
          this.updatePaginatedData();
        },
        error: err => console.error(err)
      });
    } else{
      this.candService.getAllInscricao().subscribe({
        next: res =>{
          console.log("dsadikashdji")
          console.log(res)
          this.applications = res
          this.updatePaginatedData();
        },
        error: err => {
          console.log(err)
        }
      })
    }



  }

  paginated: Application[] = [];

  pageSize = 2;
  currentPage = 0;

  updatePaginatedData() {
    const start = this.currentPage * this.pageSize;
    const end = start + this.pageSize;
    this.paginated = this.applications?.slice(start, end) || []
  }

  onPageChange(event: any) {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.updatePaginatedData();
  }

  reloadIncri(vagaId : any){
    this.recService.getInscricoesVaga(vagaId).subscribe({
      next: res => {
        this.applications = res;
        this.updatePaginatedData();
      },
      error: err => console.error(err)
    })
  }


  reloadOportunidades() {
    this.candService.getAllInscricao().subscribe({
      next: (res) => {
        this.applications = res;
        this.updatePaginatedData();
      },
      error: (err) => console.error(err)
    });
  }


  cancelarCandidatura(id: any) {
    this.candService.cancelarInscricao(id).subscribe({
      next: res => {
        console.log(res)
      },
      error: err => {
      console.log(err)
    }
    })
  }

  aprovarCandidato(id: number) {
    this.recService.updateStatus(id, 'INTERVIEW').subscribe({
      next: () => {},
      error: err => console.error(err)
    });
  }

  reprovarCandidato(id: number) {
    this.recService.updateStatus(id, 'REJECTED').subscribe({
      next: () => {this.reloadIncri(id)},
      error: err => console.error(err)
    });
  }

  marcarComoContratado(id: number) {
    this.recService.updateStatus(id, 'HIRED').subscribe({
      next: () => {this.reloadIncri(id)},
      error: err => console.error(err)
    });
  }

  marcarComoVisto(id: number) {
    this.recService.updateStatus(id, 'VIEWED').subscribe({
      next: () => {this.reloadIncri(id)},
      error: err => console.error(err)
    });
  }
}
