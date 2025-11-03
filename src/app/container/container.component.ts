import { AfterContentInit, Component, ContentChild, Host, OnInit } from '@angular/core';
import { CompanyComponent } from '../company/company.component';
import { CabinServService } from '../cabin/Services/cabin-serv.service';


@Component({
  selector: 'ask-container',
  standalone: true,
  imports: [],
  templateUrl: './container.component.html',
  styleUrl: './container.component.scss',
  // providers: [CabinServService] // for making another instance if the source has 'root', or avoid if the source has 'any'
})
export class ContainerComponent implements OnInit, AfterContentInit {

  @ContentChild(CompanyComponent) company!: CompanyComponent
  
  // Use @Host() if you want this component to be your host NB: 'providers' must be provided 

  // constructor(@Host() private cabinServ: CabinServService){}
  constructor(){}

  ngOnInit(): void {
    
  }
  
  ngAfterContentInit(): void {
    // console.log(this.company)
    // this.company.emplyName = 'Jude';
  }



}
