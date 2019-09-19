import { Component, OnInit ,ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { UserService } from '../../shared/users/user.service';
import { StorageService } from '../../shared/storage/storage.service';

@Component({
  selector: 'app-new-user',
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.scss']
})
export class NewUserComponent implements OnInit {
  @ViewChild('groupDlg') groupDlg: ModalComponent;
 techlist=[
   {No:1,techName:"tester"},
   {No:2,techName:"test"},
   {No:3, techName:"tested"}
  ]
  Group:any;

  constructor( private router: Router, private userInfo: UserService,private storage: StorageService,) {      
console.log("techlist",this.techlist)
}

  ngOnInit() {
  }
  addGroup(){
    this.groupDlg.open();
  }
  onConfirmAdd(){
    this.groupDlg.close();
  }
  onCancelAdd(){
    this.groupDlg.close();
  }
}
