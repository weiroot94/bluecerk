import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-new-user',
  templateUrl: './view-new-user.component.html',
  styleUrls: ['./view-new-user.component.scss']
})
export class ViewNewUserComponent implements OnInit {
 user=[
   {name:'test',date:'11/12/2019',email:'test@gmail.com',role:'technician'},
   {name:'Abc',date:'21/12/2019',email:'abc@gmail.com',role:'manager'},
   {name:'Joy',date:'21/12/2019',email:'joy@gmail.com',role:'admin'},
 ]
 userinfo:any;
  constructor(public router:Router) { }

  ngOnInit() {
  }
  viewMore(item){
    this.userinfo=item;
    console.log("userInfo11",this.userinfo)
    this.router.navigate(['/main/viewUserInfo'],{queryParams:{"item": JSON.stringify(this.userinfo)}});
  }

}
