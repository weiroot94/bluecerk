import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-group-managers-list',
  templateUrl: './group-managers-list.component.html',
  styleUrls: ['./group-managers-list.component.scss']
})
export class GroupManagersListComponent implements OnInit {
  managers=[
    {no:"1",name:"test"},
    {no:"2",name:"tester"}
  ]
  constructor() {
    console.log("manager",this.managers)
   }

  ngOnInit() {
  }



}
