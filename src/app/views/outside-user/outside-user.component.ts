import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-outside-user',
  templateUrl: './outside-user.component.html',
  styleUrls: ['./outside-user.component.scss']
})
export class OutsideUserComponent implements OnInit {
userEmail=[
  {id:1,email:'abc@getMaxListeners.com'},
  {id:2,email:'test@getMaxListeners.com'},
  {id:3,email:'abc111@getMaxListeners.com'}
]

organization=[
  {id:'1',name:'Web'},
  {id:'2',name:'Dev'},
];
id:any;
org:any;
email_Id:any
  constructor(public route:Router) { }

  ngOnInit() {
  }


  addUser($event){

  }

  selectUser(name){
    console.log("id",id)
    var id = this.userEmail.find(x => x.email == name);
    this.email_Id = id.id;
    console.log(this.email_Id);
   if(this.email_Id ==1)
   {
     this.org= 'web'
   }else{
    this.org= 'dev'
   }
  }
  addPermissions($event){

  }

  selectPermissions(){
   
  }
  goToUser(){
    this.route.navigate(['/main/authorisedUser']);
  }
  goToInvite(){
    this.route.navigate(['/main/inventUser']);
  }
  addNewUser(){
    this.route.navigate(['/main/addNewUser'])
  }
}
