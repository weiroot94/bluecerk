import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {

  roles=[
    {name :"Billing",href: "/billing" ,i:"fa fa-money"},
  {name :"Company Profile",href: "/company-profile", i:"fa fa-user fa fa-user-circle"} ,
  {name :"Inventory",href:"/inventory",i:"fa fa-list"} ,
  {name :"Roles",href:"/roles",i:"fa fa-user fa"} ,
 
]

  constructor() { }

  ngOnInit() {
  }
  navigate(url){
    window.location.href=url;
   }

}
