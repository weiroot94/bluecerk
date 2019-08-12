import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {

  roles=[
    {name :"Billing",href: "/main/billing" ,i:"fa fa-money"},
  {name :"Company Profile",href: "/company-profile", i:"fa fa-user fa fa-user-circle"} ,
  {name :"Inventory",href:"/inventory",i:"fa fa-list"} ,
  {name :"Roles",href:"/roles",i:"fa fa-user fa"} ,
  {name :"Add Brand",href:"/brand",i:"fa fa-tag"} ,
  {name :"Add Job",href:"/visitlist",i:"fa fa-user fa"} ,
  {name :"Add Type",href:"/type",i:"fa fa-wrench"} ,
  {name :"",href:"",i:""} ,
 
]
hovered:boolean;

  constructor() { }

  ngOnInit() {
  }
  navigate(url){
    window.location.href=url;
   }
   

}
