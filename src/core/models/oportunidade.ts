import {Address} from './auxiliares/address';
import {AreaDeTrabalho} from './areaDeTrabalho';
import {Empresa} from './empresa';
import {Perfil} from './perfil';

export interface Oportunidade {
  id?: number;
  title?: string;
  description?: string;
  publishedAt?: string;
  expiresAt?: string;
  workloadHours?: number;
  salary?: number;
  benefits?: string;
  requirements?: string;
  address?: Address;
  jobArea?: AreaDeTrabalho;
  company?: Empresa;
  recruiter?: Perfil;
  remote?: boolean;
}
