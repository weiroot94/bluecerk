import { Component, OnInit } from '@angular/core';
import { ToasterService} from 'angular2-toaster';
import { FormGroup} from '@angular/forms';
import { Location } from '@angular/common';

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
]
  constructor(private location: Location,) { }

  ngOnInit() {
  }
  navigate(url){
    window.location.href=url;
   }
   goBack() {
    this.location.back();
  }
}
