import { Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, FormsModule, NgForm, Validators } from '@angular/forms';
import { HoverDirective } from '../Hover/hover.directive'
import { EmailvalidatorDirective } from '../emailvalidator/emailvalidator.directive';
import { Router } from '@angular/router';
import { LoginService } from './login.service';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { User } from '../user';
import { LocalStorageService } from './local-storage.service';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from "@angular/material/form-field";

@Component({
  selector: 'ask-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HoverDirective, EmailvalidatorDirective, ReactiveFormsModule, MatTooltipModule, MatFormFieldModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})

export class LoginComponent implements OnInit {


  loginForm!: NgForm

  email: string = '';
  password: string = '';
  tags: string = '';

  disTags: string[] = [];
  tog: boolean = true;

  sign_in: User = {
    email: '',
    password: '',
    username: '',
    name: '',
    age: undefined,
    gender: '',
  }


  constructor(private route: Router, private fromLogServ: LoginService, private formBuild: FormBuilder, private snack: MatSnackBar, private localStore: LocalStorageService){
   
  }

  ngOnInit(): void {
  }

  // loginBut(){
  //   this.fromLogServ.login(this.sign_in).subscribe((response) => {
  //     // response.body
  //     const token_header = response.headers.get('Authorization');
  //     this.localStore.set('Authorization', token_header!)

  //     this.route.navigate(['/rooms'])
  //     this.snack.open('Login successfully!', 'Continue', {duration: 3000})
  //     this.fromLogServ.isLoggedIn = true;
  //     this.fromLogServ.isAdmin = true;
  //   })


  // }
  
  
  loginButton(){
    if(this.fromLogServ.loginBoss(this.email, this.password)){
   
      this.route.navigate(['/rooms'])

      // this.route.navigate(['/rooms', 'add'])
      // this.route.navigateByUrl('/rooms/add',)
    }
  }


  display(){
    if(this.tags.length !== 0){
      this.disTags = this.tags.split(',')
      // this.disTags.push(this.tags)
      return this.forDisplay();
    }else{
      this.snack.open('Empty tag field!', 'Continue', { duration: 3000, panelClass: 'snack_bar' })
      return this.tog;  
    }
  }

  forDisplay(){
    this.tog = !this.tog;
  }


  

}
