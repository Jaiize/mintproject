import { AfterViewInit, Component, ElementRef, inject, OnInit, Renderer2, Self, ViewChild } from "@angular/core";
import { SharedDataService } from "../Services/shared-data.service";
import { CabinServService } from "../cabin/Services/cabin-serv.service";
import { RoomsList } from "../Roomie";
import { MatDialog, MatDialogActions, MatDialogClose, MatDialogTitle } from "@angular/material/dialog";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatDialogRef } from "@angular/material/dialog";
import { MatDialogModule } from "@angular/material/dialog";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { CommonModule } from "@angular/common";
import { MatButtonModule } from "@angular/material/button";
import { FormsModule } from "@angular/forms";
import { NgModel, NgForm } from "@angular/forms";
import { Router } from "@angular/router";
import { LocalStorageService } from "../login/local-storage.service";

export interface dialogAll {
  roomId: number;
  roomNum: string;
  roomType: string;
}

export interface signUp {
  name: string;
  username: string;
  email: string;
  age?: number;
  gender: string;
  password: string;

}

@Component({
  selector: "ask-company",
  standalone: true,
  imports: [MatDialogModule, MatSnackBarModule, CommonModule, FormsModule],
  templateUrl: "./company.component.html",
  styleUrl: "./company.component.scss",
  providers: [NgModel]
  // providers: [CabinServService] // for making another instance if the source has 'root'
})
export class CompanyComponent implements OnInit, AfterViewInit {
  emplyName = "John";
  showCase!: RoomsList[];
  dialog = inject(MatDialog);
  message: string = "Room details Deleted!";
  // token_master!: string | null
  token_master!: string | null

  sign_up: signUp = {
    name: '',
    username: '',
    email: '',
    age: undefined,
    gender: '',
    password: '',
  }
  repeatpassword!: string;
  @ViewChild('display') master!: ElementRef
  @ViewChild('disc') errorMsg!: ElementRef


  // Using @Self() 'providers' must be provided and to stop scan on here

  // constructor(@Self() private cabinServ: CabinServService, private shared: SharedDataService){}
  constructor(private cabinServ: CabinServService, private shared: SharedDataService, private snack: MatSnackBar, private route: Router, private render: Renderer2,
    private element: ElementRef, private locStorServ: LocalStorageService
  ) { }

  ngOnInit(): void {
    this.cabinServ.getRooms$.subscribe((seen) => {
      this.showCase = seen;
    });
    
  
  }

  ngAfterViewInit(): void {
  
    this.render.listen(this.master.nativeElement, 'input', () => {
      if(this.master.nativeElement.value === ''){
        setTimeout(() =>{
          this.render.setStyle(this.errorMsg.nativeElement, 'top', '107%')
          this.render.setStyle(this.errorMsg.nativeElement, 'opacity', '1')
          this.render.setStyle(this.errorMsg.nativeElement, 'visibility', 'visible')
        }, 50)
      }
      console.log('Listener works!')
    })   

  }

  openDialog(id: number, roomNo: string, roomT: string) {
    const dialogRef = this.dialog.open(QuestionDialog, {
      data: { roomId: id, roomNum: roomNo, roomType: roomT },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if(result !== undefined){
        this.cabinServ.toDeleteRoom(result).subscribe((response) => {
          this.showCase = response
          this.snack.open(`${this.message}`, "Okay", { duration: 2500 });
        });
      }
    });

    dialogRef.disableClose = true;
  }

  // Need more resources
  sendMsg() {
    if (this.shared.message.closed === false) {
      this.shared.setMessage("Hi");
      console.log(this.shared.message);
    }
    this.shared.setMessage("Hello");
    console.log(this.shared.message);
  }

  register(formIns: NgForm){
    if(this.sign_up.password === this.repeatpassword){
      this.cabinServ.toRegister(this.sign_up).subscribe(response => {
        // this.token_master = response.headers.get('Authentication')
        // this.locStorServ.set('Authentication', `Bearer ${this.token_master!}`)

        this.route.navigateByUrl('/rooms');
        this.snack.open('User is successfully resgistered!', 'Okay', {duration: 3000});
        // formIns.reset()
      })
    }else{
      this.snack.open('Passwords Do not match!', 'Okay', {duration: 3000})
    }

  }





}






@Component({
  selector: "ask-questionDialog",
  templateUrl: "./question.Dialog.html",
  styleUrl: "./question.dialog.scss",
  standalone: true,
  imports: [
    MatDialogModule,
    CommonModule,
    MatDialogTitle,
    MatDialogClose,
    MatDialogActions,
    MatSnackBarModule,
    MatButtonModule,
  ],
})
export class QuestionDialog {
  dialogRef = inject(MatDialogRef<QuestionDialog>);
  dialogData = inject<dialogAll>(MAT_DIALOG_DATA);

  roomType: string = this.dialogData.roomType;
  roomNo: string = this.dialogData.roomNum;
  roomId: number = this.dialogData.roomId;

  constructor(private readonly snack: MatSnackBar) { }

  onClick() {
    this.dialogRef.close();
  }
}

// 🍕🍟🌭✔👍✨👏✌
