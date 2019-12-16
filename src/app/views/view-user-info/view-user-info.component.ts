import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-user-info',
  templateUrl: './view-user-info.component.html',
  styleUrls: ['./view-user-info.component.scss']
})
export class ViewUserInfoComponent implements OnInit {
  userInfo:any;
  permissions=[
    {name:'Add'},
    {name:'Edit'},
    {name:'Delete'},
    {name:'Update'},
    {name:'Remove'},

  ]
  constructor(public router:Router,public route:ActivatedRoute) {
    this.userInfo= JSON.parse(this.route.snapshot.queryParams['item']);
    console.log('userInfo',this.userInfo)
   }

  ngOnInit() {
  }

}
