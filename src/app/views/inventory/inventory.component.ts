import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';


import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';


@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {
  public groupList: Array<any> = [];
  public InventGroupList: Array<any> = [];
  public groupname :any;
  searchOpt: any = {
    name: '',
};

  inventoryName=[{name:"Asus 3090",type:"A1",group:"GroupA"},
                  {name:"Pc Beta",type:"A3",group:"GroupB"}
               ]

  constructor(     public colors: ColorsService,
    public http: Http,
    private route: ActivatedRoute,
    private router: Router,
    private userInfo: UserService,
    private storage: StorageService,
    private mdToast: ToasterService) { }

  ngOnInit() {
    this.refreshInfo();
  }

    refreshInfo() {
      debugger;
      let params = {
          UserId: this.userInfo.getUserInfo('id'),
          Token: this.userInfo.getUserInfo('token'),
      };

      console.log("Param", params);
      
      let url = EnvVariables.SERVER_ADDR + EnvVariables.GROUP_LIST;
      this.http.post(url, params).subscribe(response => {
          debugger;
          let result = response.json();
          console.log(result);
          if(result.Success == true) {
              let list = result.Data;
              list.map((item, index) => {
                  list[index]['No'] = index + 1;
              });
              this.groupList = list;
              this.InventGroupList =list;
          } else {
              this.toast("Failed on loading groups!", "failed");
          }
      }, error => {
          this.toast("Error on http request!", "failed");
      });
  }
  public toast(text, type) {
    var toast: Toast = {
        type: type,
        title: text,
        showCloseButton: true
    };
    
    this.mdToast.pop(toast);
  }

  filterSearch() {
    let list = [];
    this.groupList.map(item => {
        if(this.searchOpt.name.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
            return;
        }
        list.push(item);
    });
    return list;
} 
  addGroup(event:any){
    this.InventGroupList = this.filterSearch();
  }
}


