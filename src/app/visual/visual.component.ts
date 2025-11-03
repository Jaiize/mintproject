import {
  AfterViewInit,
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  Renderer2,
  Signal,
  signal,
  TemplateRef,
  ViewChild,
} from "@angular/core";
import { MatSelectModule } from "@angular/material/select";
import { MatNativeDateModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { ReactiveFormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { FormControl, FormsModule } from "@angular/forms";
import { Observable, startWith, map, Subscription } from "rxjs";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatButtonToggleModule } from "@angular/material/button-toggle";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { MatSliderModule } from "@angular/material/slider";
import { AsyncPipe, ViewportScroller } from "@angular/common";
import {
  MAT_DIALOG_DATA,
  MatDialogContainer,
  MatDialogTitle,
} from "@angular/material/dialog";
import { MatDialogRef } from "@angular/material/dialog";
import { MatDialogContent } from "@angular/material/dialog";
import { MatDialogActions } from "@angular/material/dialog";
import { MatDialogClose } from "@angular/material/dialog";
import { MatDialog } from "@angular/material/dialog";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatCardModule } from "@angular/material/card";
import { MatChipsModule } from "@angular/material/chips";
import { CommonModule } from "@angular/common";
import { MatDividerModule } from "@angular/material/divider";
import { StartDirective } from "./Visual-Directive/Start.directive";
import { DropDirective } from "./Visual-Directive/Drop.directive";
import { DynamicTabsDirective } from "./Visual-Directive/Dynamic-tabs.directive";
import {
  NavigationEnd,
  NavigationStart,
  Router,
  RouterLink,
  Scroll,
} from "@angular/router";
import { PlatformLocation } from "@angular/common";
import { GlobalSessionStorage } from "../session.stotage";
import { Task, DialogData, model } from "../Roomie";
import { equal } from "assert";
import { style } from "@angular/animations";



@Component({
  selector: "ask-visual",
  standalone: true,
  imports: [
    MatSelectModule,
    MatNativeDateModule,
    MatCardModule,
    DynamicTabsDirective,
    StartDirective,
    DropDirective,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatSlideToggleModule,
    ReactiveFormsModule,
    MatButtonToggleModule,
    MatAutocompleteModule,
    MatSliderModule,
    MatCheckboxModule,
    AsyncPipe,
    MatButtonModule,
    CommonModule,
    MatChipsModule,
    RouterLink,
  ],
  templateUrl: "./visual.component.html",
  styleUrl: "./visual.component.scss",
  providers: [],
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class VisualComponent implements OnInit, AfterViewInit {
  imagePath: string;
  image: string;
  activeTab = "0";
  @ViewChild("optList") optList!: ElementRef;
  showContent: boolean = false;
  showOpt: boolean = false;


  @ViewChild("honDrag") long!: ElementRef;

  tabs = ["Home", "Menu 1", "Menu 2", "Menu 3", "Menu 4"];

  myControl = new FormControl("");
  options = ["One", "Two", "Three", "Four"];
  filteredOptions = new Observable<string[]>();

  hidesingle = signal(false);
  hidemulti = signal(false);

  animal = signal("");
  My_name = model("");
  readonly dialog = inject(MatDialog);



  tasks = signal<Task>({
    name: "Parent port",
    completed: false,
    subtasks: [
      { name: "Child 1", completed: false },
      { name: "Child 2", completed: false },
      { name: "Child 3", completed: false },
    ],
  });

  constructor(
    private snack: MatSnackBar,
    private render: Renderer2,
    private location: PlatformLocation,
    private route: Router,
    private sessStore: GlobalSessionStorage,
    private viewportScroller: ViewportScroller
  ) {
    this.imagePath = "/assets/image/G-wagon.jpg";
    this.image = "/assets/image/adidas duffel bag.jpg";

    // const scrollPosition = () => this.route.events.pipe(
    //   map((event) => {
    //     if(event instanceof Scroll){
    //       console.log(event.position)
    //       return event.position
    //     }
    //     return [0, 0];

    //   })
    // )

    // effect(() => {
    //   if (scrollPosition()){
    //     // viewportScroller.scrollToPosition(scrollPosition()!)
    //   }
    // })


  }

  duffelBag() {
    this.showContent = !this.showContent;
  }

  readonly partiallyComplete = computed(() => {
    const task = this.tasks();
    if (!task.subtasks) {
      return false;
    }
    return (
      task.subtasks.some((get) => get.completed) &&
      !task.subtasks.every((get) => get.completed)
    );
  });

  update(completed: boolean, index?: number) {
    this.tasks.update((task) => {
      if (index === undefined) {
        task.completed = completed;
        task.subtasks?.forEach((get) => (get.completed = completed));
      } else {
        task.subtasks![index].completed = completed;
        task.completed = task.subtasks?.every((get) => get.completed) ?? true;
      }
      return { ...task };
    });
  }



  ngOnInit(): void {
    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(""),
      map((see) => this.filterFunc(see || ""))
    );

  }

  private startX!: number;
  private offsetLeft!: number;
  
  ngAfterViewInit(): void {
    const longer = this.long.nativeElement as HTMLElement;
    let isDown = false;
    let walk: number;

    
    longer.addEventListener('mousedown', (eve) => {
      isDown = true;
      eve.preventDefault();
      longer.style.cursor = 'grabbing';
      this.startX = eve.clientX;
      this.offsetLeft = longer.offsetLeft;
      
    });

    document.addEventListener('mouseup', (e) => {
      isDown = false;
      longer.style.cursor = 'grab';
    })
    
    document.addEventListener('mousemove', (e) => {
      walk = this.offsetLeft + (e.clientX - this.startX);

      if(isDown){

        if(walk! >= -10){
          longer.style.left = '0px'
        }else if (walk! <= -410){
          longer.style.left = '-410px'
        }else{
          e.preventDefault();
          longer.style.left = `${walk}px`;
          
          // http://localhost:4200/
          
          // console.log(`scrollLeft = ${longer.scrollLeft}, offLeft ${longer.offsetLeft}, DoffseyX = ${e.offsetX}, clientX = ${e.clientX - 220}`, walk, longer.style.left)
          longer.style.cursor = 'grabbing';
        }
      }
    })

    const boxWidth = 200;
    let currentPos = 0;
    let switcher: number;

    const side = document.querySelector('mat-sidenav-content');

    longer.addEventListener('wheel', (e) => {
      side!.scrollTop = 0;
          
      if(e.deltaY > 0){
        currentPos = Math.min(currentPos + 1, (boxWidth * 3));
        switcher = boxWidth - (boxWidth * currentPos + 1)
      } else {
        currentPos = Math.max(currentPos - 1, 0);
        switcher = boxWidth - (boxWidth * currentPos - 1)
      }

      // Not working still in progress
      // if(switcher! >= -10){
      //   longer.style.left = '0px'
      // }else if (switcher! <= -410){
      //   longer.style.left = '-410px'
      // }

      longer.style.left = `${switcher}px`;
      
    })


    /**
     * Mechanism for option-list display
     */
    const forOpt = this.optList.nativeElement as HTMLElement;
    side?.addEventListener('click', (e) => {
      if(e.target === forOpt){
        this.displayOptions();
      }else{
        this.showOpt = false;
      }
    })

    /**
     * To hide option list displayed while scrolling
     */
    side?.addEventListener('scroll', (eve) => {
      this.showOpt = false;
    })

    

    // Works
    // this.location.onPopState(() => {
    //   if(window.location.pathname === '/visual'){
    //     setTimeout(() => {
    //       side?.scrollTo({top: 650, behavior: 'smooth'})
    //     }, 800);
    //   }
    //   console.log("Popped!")
    // })
  }


  
  displayOptions(){
    this.showOpt = !this.showOpt;
  }


  private filterFunc(value: string): string[] {
    const filtValue = value.toLowerCase();

    return this.options.filter((val) => val.toLowerCase().includes(filtValue));
  }

  togglesingle() {
    this.hidesingle.update((chng) => !chng);
    // this.hidesingle = !this.hidesingle // If hidesingle is a boolean-type var.;
  }

  togglemulti() {
    this.hidemulti.update((chng) => !chng);
  }


  sliderFunc(value: number): string {
    if (value >= 1000) {
      return Math.round(value / 1000) + "k";
    }
    return `${value}`;
  }


  openDialog(): void {
    const master = this.dialog.open(DialogPanel, {
      data: { name: this.My_name, animal: this.animal() },
      panelClass: "custom-dialog",
    });
    
    master.afterClosed().subscribe((result) => {
      if (result !== undefined) {
        this.animal.set(result);
        this.snack.open("Dialog closed!", "Continue", {
          duration: 3000,
          horizontalPosition: "end",
        });
      }
    });

    /**
     * To disable closing the dialog when user clicks outside the dialog panel
     */
    master.disableClose = true; 
  }


}
























@Component({
  selector: "ask-dialog-panel",
  templateUrl: "./Dialog.panel.html",
  standalone: true,
  imports: [
    MatDialogTitle,
    MatInputModule,
    CommonModule,
    MatSelectModule,
    AsyncPipe,
    MatAutocompleteModule,
    MatButtonModule,
    FormsModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatDialogActions,
    MatDialogContent,
    MatDialogClose,
  ],
  styleUrl: "./Dialog.panel.scss",
})
export class DialogPanel implements OnInit {
  readonly dialogRef = inject(MatDialogRef<DialogPanel>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  animal = model(this.data.animal);

  picker = new FormControl(this.animal);
  pets = ["Dog", "Cat", "Parrot"];
  host = new Observable<string[]>();

  pet_Breed = new FormControl<string | null>("");

  constructor() {}

  ngOnInit(): void {
    this.host = this.picker.valueChanges.pipe(
      startWith(""),
      map(fill => this.forFilter(fill || ""))
    );
  }

  // pickMe(){
  //   return this.picker.getRawValue();
  // }

  forFilter(value: string): string[] {
    const filval = value.toLowerCase();
    return this.pets.filter((result) => result.toLowerCase().includes(filval));
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
