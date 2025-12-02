import { Component } from '@angular/core';
import {Oportunidade} from '../../../core/models/oportunidade';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {DatePipe, DecimalPipe} from '@angular/common';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {CandidateService} from '../../../core/service/candidate-service';
import {MatButton} from '@angular/material/button';
import {OportunidadeService} from '../../../core/service/oportunidade-service';
import {MatIcon} from '@angular/material/icon';
import {Usuario} from '../../../core/models/usuario';
import {AuthService} from '../../../core/service/auth-service';

@Component({
  selector: 'app-oportunidade-detalhe',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardHeader,
    MatCardSubtitle,
    MatCardHeader,
    MatCardContent,
    DecimalPipe,
    DatePipe,
    MatButton,
    MatCardActions,
    MatIcon,
    RouterLink
  ],
  templateUrl: './oportunidade-detalhe-component.html',
  styleUrl: './oportunidade-detalhe-component.css',
})
export class OportunidadeDetalheComponent {

  oportunidade: any;
  userFromToken: Usuario | null = null

  constructor(
    private route: ActivatedRoute,
    private oportunidadeService: OportunidadeService,
    private cService : CandidateService,
    private auth : AuthService,
    private router : Router
  ) {}

  ngOnInit() {


    this.userFromToken = this.auth.getUserFromToken();

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.oportunidadeService.getOportunidade(id)
        .subscribe(op => this.oportunidade = op);
    }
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

  // cancelar(id : any) {
  //   this.cService.cancelarInscricao(id).subscribe({
  //     next: res =>{
  //       console.log(res)
  //     },
  //     error: (err) => {
  //       console.group("Erro na requisição");
  //       console.log("Status:", err.status);
  //       console.log("Mensagem:", err.message);
  //       console.log("Resposta do backend:", JSON.stringify(err.error, null, 2));
  //       console.groupEnd();
  //     }
  //
  //   })
  // }
  verInscricoes(oportunidade: any) {
    this.router.navigate(['/home/inscricoes', oportunidade.id]);
  }
}
