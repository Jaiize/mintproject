import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Fam } from '../Roomie';
// import { User } from '../user';


@Injectable({
  providedIn: 'root'
})

export class LoginService {

  isLoggedIn: boolean = false;
  isAdmin: boolean = false;
  // bar = time;

  constructor(private snack: MatSnackBar, private http: HttpClient){ }

  // login(user: User){
  //   return this.http.post<User>('/api/auth/login', user, {observe: 'response'})
  // }


  loginBoss(email: string, password: string) {
    if(email === "TycoonJaize" && password === "admin"){
      this.isLoggedIn = true;
      this.isAdmin = true;
      this.snack.open('Welcome Admin! 👏', 'Okay', {duration: 3000});
          
    } else if(email === "user@gmail.com" && password === "user"){
      this.isLoggedIn = true;
      this.isAdmin = false;
      this.snack.open('Welcome User! ✨', 'Okay', {duration: 3000})
    } else if(email === "" || password === "") {
      this.isLoggedIn = false;
      this.isAdmin = false;
      this.snack.open('Field(s) can\'t be empty!', 'Okay', {duration: 3000})
    } else {
      this.snack.open('Username | Password incorrect!', 'Okay', {duration: 3000})
    }
      return this.isLoggedIn;

  }

    // Default timeout (Run code after 3s)
    // setTimeout(() => {
    //   this.snack.dismiss()
    // }, 3000);

    // Default interval (Run code every 3s)
    // setInterval(() => {
    //   this.snack.dismiss()
    // }, 3000)


    theFamily(fam: Fam){
      return this.http.post<Fam>('/api/family', fam)
    }




  
}
// 🍕🍟🌭✔👍✨👏✌