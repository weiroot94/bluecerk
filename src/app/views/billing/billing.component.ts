import { Component, OnInit } from '@angular/core';
import { ToasterService} from 'angular2-toaster';
import { FormGroup} from '@angular/forms';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../shared/users/user.service';
@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss']
})
export class BillingComponent implements OnInit {

  valForm2: FormGroup;
  userdata: any;
  role: any;
  toasterService: ToasterService;
  public navItems: any;
  history=[
    {name :"Billing Methods",click: "/main/billingmethod" ,i:"fa fa-money"},
    {name :"History",click: "/main/billinghistory", i:"cui-task"} ,
    {name :"Subscriptions",click: "/main/subscribeuser" ,i:"fa fa-users"},
]
roles=[
  {name :"Billing Methods",click: "/main/billingmethod" ,i:"fa fa-money"},

  {name :"Subscriptions",click: "/main/subscribeuser" ,i:"fa fa-users"},
  {name :"",click: "", i:""} ,
]
  constructor(private location: Location,  private userInfo: UserService,public router:Router) {
    this.userdata = JSON.parse(this.userInfo.getUserData('userInfo'));
    this.role = this.userdata['permissions']['role'];
    if (this.role == 3 || this.role == 0) {
        this.navItems = this.history;
    } else if (this.role == 2 || this.role == 1 ) {
        this.navItems = this.roles;
    }
   }

  ngOnInit() {
  }
  OnClick(click) {
 
        this.router.navigate([click]);
    
}

  navigate(url){
    // window.location.href=url;
    this.router.navigate([url]);
   }
   goBack() {
    this.location.back();
  }
}
