import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-billing-history',
  templateUrl: './billing-history.component.html',
  styleUrls: ['./billing-history.component.scss']
})
export class BillingHistoryComponent implements OnInit {
  cardhistorylist:any
  constructor( private router: Router,) { }

  ngOnInit() {
  }
  showReport(){
        this.router.navigate(['/main/invoice']);
    }
}
