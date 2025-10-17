import { Component } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthRequest, Demande} from '../../models';
import {AuthService} from '../../auth.service';
import {DemandeService} from '../../services/demande.service';

@Component({
  selector: 'app-connexion',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.scss'
})
export class ConnexionComponent {
  loginForm:FormGroup=new FormGroup({
    login:new FormControl('',Validators.required),
    password:new FormControl('',Validators.required)
  })

  constructor(
    private authService:AuthService,
    private demandeService:DemandeService) {
  }

  connexion(){
    const request:AuthRequest={
      email:this.loginForm.get('login')?.value,
      motDePasse:this.loginForm.get('password')?.value
    }

    console.log('form',request)
    this.authService.connexion(request).subscribe({
      next:(result)=>{
        console.log('result', result)
        localStorage.setItem('USER_TOKEN',result.token)
      },
      error:(err)=>{
        console.log('errer code='+err.status)
        console.log('errer '+err)
      },
      complete:()=>{
        console.log('okconnexion');

        this.loadDemandes()

      }
    })
  }

  private loadDemandes() {
    this.demandeService.listeDemandes().subscribe({
      next:(result)=>{
        console.log('liste des demandes', result)
      },
      error:(err)=>{
        const code=err.status;
        console.log('code err',code);
        console.log('error',err)
      }
    })
  }
}
