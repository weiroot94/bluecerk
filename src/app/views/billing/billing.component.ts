import { Component, OnInit } from '@angular/core';
import { ToasterService} from 'angular2-toaster';
import { FormGroup} from '@angular/forms';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss']
})
export class BillingComponent implements OnInit {

  valForm2: FormGroup;
    
  toasterService: ToasterService;
  history=[
    {name :"Billing Methods",href: "/main/billingmethod" ,i:"fa fa-money"},
    {name :"History",href: "/main/billinghistory", i:"cui-task"} ,
    {name :"Subscriptions",href: "/main/subscribeuser" ,i:"fa fa-users"},
]
  constructor(private location: Location,public router:Router) { }

  ngOnInit() {
  }
  navigate(url){
    // window.location.href=url;
    this.router.navigate([url]);
   }
   goBack() {
    this.location.back();
  }
}
