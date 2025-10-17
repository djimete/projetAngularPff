export interface AuthRequest {
  motDePasse:string;
  email:string;
}

export interface AuthResponse {
  token:string;
}

export interface Demande {

idDemande: number;

 message:string;

statusDemande:string;
}
