import {Address} from './auxiliares/address';
import {AcademicHistory} from './auxiliares/academic-history';
import {Experiences} from './auxiliares/experiences';

export interface Perfil{
  id? : number
  email?: string,
  fullName?: string,
  phone? : string,
  birthDate?: string,
  address?: Address | null,
  academicHistory? : AcademicHistory[],
  experiences?: Experiences[]




}
