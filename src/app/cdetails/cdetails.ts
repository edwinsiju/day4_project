import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api-service';

@Component({
  selector: 'app-cdetails',
  imports: [],
  templateUrl: './cdetails.html',
  styleUrl: './cdetails.css',
})
export class Cdetails {
  products: any;
  id:number=0;
   constructor(private apiservice: ApiService,private cdr : ChangeDetectorRef,private route:ActivatedRoute) { }
  ngOnInit() {
    this.id=this.route.snapshot.params['id'];
    this.apiservice.getitembyid(this.id).subscribe((data : any) => {
      this.products = data;
      this.cdr.detectChanges();
    });
  }
}
