import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Slider } from '../slider';
import { MatGridListModule } from '@angular/material/grid-list'
import { LoginService } from '../login/login.service';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs'
import { VgCoreModule } from '@videogular/ngx-videogular/core';
import { VgControlsModule } from '@videogular/ngx-videogular/controls';
import { VgBufferingModule } from '@videogular/ngx-videogular/buffering';
import { VgOverlayPlayModule } from '@videogular/ngx-videogular/overlay-play';
import { Fam } from '../Roomie';
// import { style } from '@angular/animations';


/**
 * Still in progress
 */
export interface MediaFormats {
  picture?: "jpeg" | "jpg",
  video?: "mp4" | "avi" | "ts" | "mkv" | "x-matroska",
  document?: "pdf" | "docx",
  audio?: "mpeg"
}

@Component({
  selector: 'ask-slides-master',
  standalone: true,
  imports: [CommonModule, MatGridListModule, FormsModule, MatButtonModule, VgCoreModule, VgControlsModule, VgBufferingModule, VgOverlayPlayModule, MatTabsModule],
  templateUrl: './slides-master.component.html',
  styleUrl: './slides-master.component.scss'
})

export class SlidesMasterComponent implements AfterViewInit {
  Slides: Slider[] = [];
  currentIndex: number = 0;
  vidPath!: string;
  audPath!: string;
  fileName!: string

  dislike: boolean = false;
  like: boolean = false;

  dislikeCount: number = 0;
  likeCount: number = 0;


  Themself!: string
  Mother!: string
  Brothers!: string
  Sisters!: string
  Children!: string

  @ViewChild('media') vidPlayer!: ElementRef
  @ViewChild('liky') liky!: ElementRef
  @ViewChild('disliky') disliky!: ElementRef
 

  constructor(private logFam: LoginService){
    this.Slides = [
      {url: '/assets/image/RR-G front.jpg', title: "Rolls-Royce black-like Ghost 2022"},
      {url: '/assets/image/RR-G Diagonal-front.jpg', title: "Rolls-Royce Grey Ghost 2023"},
      {url: '/assets/image/RR-G diagonal-rear.png', title: "Rolls-Royce Rear black-like Ghost 2023"},
    ]

    this.vidPath = '../../assets/videos/Wande Coal, DJ Tunez - Iskaba [Official Video].mp4'
    this.audPath = '../../assets/Audio/09. Flex Up - (SongsLover.com).mp3'
    

  }

  /*
  nextBut(){
    const vidControl = this.vidPlayer.nativeElement as HTMLVideoElement
    vidControl.currentTime += 10
  }
  prevBut(){
    const vidControl = this.vidPlayer.nativeElement as HTMLVideoElement
    vidControl.currentTime -= 10
  }*/

  toLike(){
    if(!this.like){
      this.likeCount++;
      this.like = true;
      const liked = this.liky.nativeElement as HTMLElement;
      liked.textContent = this.likeCount.toString();
      
      if(this.dislike){
        this.dislikeCount--;
        this.dislike = false;
        const disliked = this.disliky.nativeElement as HTMLElement;
        disliked.textContent = this.dislikeCount.toString();
      }  
    }

  }

  toDislike(){
    if(!this.dislike){
      this.dislikeCount++;
      this.dislike = true;
      const disliked = this.disliky.nativeElement as HTMLElement;
      disliked.textContent = this.dislikeCount.toString();

      if(this.like){
        this.likeCount--;
        this.like = false;
        const liked = this.liky.nativeElement as HTMLElement;
        liked.textContent = this.likeCount.toString();
      }
    }

  }


  ngAfterViewInit(): void {
    // console.log('Interval works!')
    // setInterval(() => {
    //   this.selectNext();
    // }, 5000)
  }

  checkPic(){
    if(typeof document !== 'undefined'){
      const fileInput = document.getElementById('fileIn') as HTMLInputElement;
      fileInput.click()
      fileInput.addEventListener('change', () => {
        const len = fileInput.files?.length;
        if (len! >= 2){
          const file = fileInput.files;
          // Then work with multiple file upload to the backend
        } else {
          const file = fileInput.files![0];
          const fileName = fileInput.files![0].name;
          this.fileName = fileName
          
          const kilo = (file.size / 1024).toFixed(0) + 'KB';
          const mega = (file.size / 1024).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'KB'
          
          const size = (file.size / 1024) <= 999 ? kilo : mega;
        }
       
        // setTimeout(() => {
        //   console.log(file, `Size = ${size} | Length = ${len} | File name = ${fileName}`)
        // }, 2000)

        // const formData = new FormData();
        // formData.append('file', file, fileName);
        // formData.append('Author', 'Tosin Emmanuel');
        // const fileGetter = formData.get('file')
      })

    }



  }

  done(){
    const fam: Fam = {
      Themself: this.Themself,
      Mother: this.Mother,
      Brothers: this.Brothers.split(', '),
      Sisters: this.Sisters.split(', '),
      Children: this.Children.split(', ')
    }
    
    this.logFam.theFamily(fam).subscribe(out => {
      console.log(out);
    });
  }

  /**
   * Download mechanism
   * Just for testing purposes only Note: res parameter should be gotten from the subscribed response
   * @param res response from the backend Note: respoonseType should be set to 'blob' at httpRequest level
   * @param filename name of the file stored at the backend
   */
  working(res: Blob, filename: string){
    const url = window.URL.createObjectURL(res);
    const a = document.createElement('a');
    document.body.appendChild(a);
    a.style.display = 'none';
    a.href = url;
    a.download = filename;
    a.click()
    window.URL.revokeObjectURL(url);
    a.remove();
  }





  selectPrevious(){
    const new_Current = (this.currentIndex === 0) ? this.Slides.length - 1 : this.currentIndex -= 1;
    this.currentIndex = new_Current;

    const seen = document.getElementById('slide');
    const seen1 = document.getElementById('slide1');
    const seen2 = document.getElementById('slide2');
    const slideholder = document.getElementById('slideholder');

    if(this.currentIndex !== this.Slides.length - 1){
      
      seen!.style.transform = `translateX(${this.currentIndex * -668}px)`;
      seen1!.style.transform = `translateX(${this.currentIndex * -668}px)`;
      seen2!.style.transform = `translateX(${this.currentIndex * -668}px)`;


      // console.log(`Index: ${this.currentIndex}, Trans: ${this.currentIndex * -668}`);

    }else if (this.currentIndex === this.Slides.length - 1){
      
      seen!.style.transform = `translateX(${this.currentIndex * 668}px)`;
      seen1!.style.transform = `translateX(${this.currentIndex * 668}px)`;
      seen2!.style.transform = `translateX(${this.currentIndex * 668}px)`;

      const take = -1336 + (-668);
      setTimeout(() => {
        slideholder!.style.opacity = '0';
        seen!.style.transform = `translateX(${take}px)`;
        seen1!.style.transform = `translateX(${take}px)`;
        seen2!.style.transform = `translateX(${take}px)`;
        console.log('One')
      }, 100)

      setTimeout(() => {
        slideholder!.style.opacity = '1';
        console.log('Two')
        seen!.style.transform = `translateX(${-1336}px)`;
        seen1!.style.transform = `translateX(${-1336}px)`;
        seen2!.style.transform = `translateX(${-1336}px)`;
      }, 400)
      
      console.log(`Index: ${this.currentIndex}, Trans: ${this.currentIndex * -668}`);
    }
  }

  selectNext(){
    const new_Current = (this.currentIndex === this.Slides.length - 1) ? 0 : this.currentIndex += 1;
    this.currentIndex = new_Current;
    
    const seen = document.getElementById('slide');
    const seen1 = document.getElementById('slide1');
    const seen2 = document.getElementById('slide2');
    const slideholder = document.getElementById('slideholder');

    if(this.currentIndex !== 0){      
      seen!.style.transform = `translateX(${this.currentIndex * -668}px)`;
      seen1!.style.transform = `translateX(${this.currentIndex * -668}px)`;
      seen2!.style.transform = `translateX(${this.currentIndex * -668}px)`;
    }else if(this.currentIndex === 0){
      const test = -(668 * 3)
      seen!.style.transform = `translateX(${test}px)`;
      seen1!.style.transform = `translateX(${test}px)`;
      seen2!.style.transform = `translateX(${test}px)`;

      setTimeout(() => {
        slideholder!.style.opacity = '0';
        seen!.style.transform = `translateX(668px)`;
        seen1!.style.transform = `translateX(668px)`;
        seen2!.style.transform = `translateX(668px)`;
      }, 100)
  
      setTimeout(() => {
        slideholder!.style.opacity = '1';
        seen!.style.transform = `translateX(0px)`;
        seen1!.style.transform = `translateX(0px)`;
        seen2!.style.transform = `translateX(0px)`;
      }, 400)
    }
    console.log(`Index: ${this.currentIndex}, Trans: ${this.currentIndex * -668}`); 
  } 

  getCurrentUrl(): string {
    return `url('${this.Slides[this.currentIndex].url}')`;
  }
  
  getTitle(): string {
    return `${this.Slides[this.currentIndex].title}`;
  }

  getCurrentIndex(index: number){
    this.currentIndex = index;
  }

}
