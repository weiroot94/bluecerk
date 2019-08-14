import { Component, OnInit } from '@angular/core';
import { Snapshot } from 'aws-sdk/clients/ec2';
import { Router ,ActivatedRoute} from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
@Component({
  selector: 'app-group-managers-list',
  templateUrl: './group-managers-list.component.html',
  styleUrls: ['./group-managers-list.component.scss']
})
export class GroupManagersListComponent implements OnInit {
  groupId:any;
  managers=[
    {no:"1",name:"test"},
    {no:"2",name:"tester"}
  ]
  constructor(  private route: ActivatedRoute,
    private router: Router,) {

    this.groupId= this.route.snapshot.paramMap.get('id');
    console.log("memberId",this.groupId);
   }

  ngOnInit() {
  }



}
