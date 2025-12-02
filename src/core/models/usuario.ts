export interface Usuario {
  uuid?: string;
  nome?: string;
  fullName? : string
  email?: string;
  role?: string;
  pid?: number;
  cid?: number |null;
}
