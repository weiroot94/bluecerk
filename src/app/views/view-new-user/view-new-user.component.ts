import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-new-user',
  templateUrl: './view-new-user.component.html',
  styleUrls: ['./view-new-user.component.scss']
})
export class ViewNewUserComponent implements OnInit {
 user=[
   {name:'test',date:'11/12/2019',email:'test@gmail.com',contact:'96385274111',address:'kolhapur'},
   {name:'Abc',date:'21/12/2019',email:'abc@gmail.com',contact:'7894561236',address:'kolhapur'},
   {name:'Joy',date:'21/12/2019',email:'joy@gmail.com',contact:'9653214587',address:'kolhapur'},
 ]
 userinfo:any;
  constructor(public router:Router) { }

  ngOnInit() {
  }
  viewMore(item){
    this.userinfo=item;
    console.log("userInfo11",this.userinfo)
    this.router.navigate(['/main/viewUserInfo'],{queryParams:{"item": JSON.stringify(this.userinfo)}, skipLocationChange: true});
  }

}
