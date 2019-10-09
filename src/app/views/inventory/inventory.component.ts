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
import { ApiProvider } from '../../service/api';


@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent {
  @ViewChild('inventDlg') inventDlg: ModalComponent;
  dateTime:any;
  nfcTags:any;
  qrCodes:any;
  searchOpt: any = {
    name: '',
};
inventoryName:any;
  constructor(public colors: ColorsService,
    public http: Http,
    private route: ActivatedRoute,
    private router: Router,
    private userInfo: UserService,
    private storage: StorageService,
    private mdToast: ToasterService,
    public apiProvider: ApiProvider) { 

    }
    
data=[1,2,3,4,5,6,7,8,9,10]
  // ngOnInit() {
  //   //this.refreshInfo();
  //   this.Inventory();
  // }
Inventory(){
  // this.apiProvider.apitoken= JSON.parse(this.userInfo.getUserData('tokn'));
  // let param ={
  //   dateTime: this.dateTime,
  //   nfcTags:this.nfcTags,
  //   qrCodes:this.qrCodes
  // }
  // this.apiProvider.Inventory(param).subscribe(response =>{
  // console.log("inventory ",response)
  // })
}
  goToInventory(){
    this.inventDlg.open();
  }
  onConfirmInventory(){
    this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
    let param ={
      dateTime: this.dateTime,
      nfcTags:this.nfcTags,
      qrCodes:this.qrCodes
    }
    this.apiProvider.Inventory(param).subscribe(response =>{
    console.log("inventory ",response)
      if (response['status'] == '1') {
        this.toast(response['message'], "success");
      } else {
          this.toast(response['message'], "failed");
      }
    })
    this.inventDlg.close();
      }
  
  
  onCancelInventory(){
    this.inventDlg.close();
  }
  public toast(text, type) {
    var toast: Toast = {
        type: type,
        title: text,
        showCloseButton: true
    };
    this.mdToast.pop(toast);
}
  goToMore(){
    this.router.navigate(["/main/inventorydetails"]);
  }
}

  // refreshInfo() {
  //   let params = {
  //     UserId: this.userInfo.getUserInfo('id'),      
  //     Token: this.userInfo.getUserInfo('token'),
  //   };
  //   let url = EnvVariables.SERVER_ADDR + EnvVariables.GROUP_LIST;
  //   this.http.post(url, params).subscribe(response => {
  //     ;
  //     let result = response.json();
  //     if (result.Success == true) {
  //       let list = result.Data;
  //       list.map((item, index) => {
  //         list[index]['No'] = index + 1;
  //       });
  //       this.groupList = list;
  //       this.InventGroupList = list;
  //     } else {
  //       this.toast("Failed on loading groups!", "failed");
  //     }
  //   }, error => {
  //     this.toast("Error on http request!", "failed");
  //   });
  // }
  // public toast(text, type) {
  //   var toast: Toast = {
  //     type: type,
  //     title: text,
  //     showCloseButton: true
  //   };
  //   this.mdToast.pop(toast);
  // }

  // filterSearch() {
  //   let list = [];
  //   this.groupList.map(item => {
  //     if (this.searchOpt.name.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
  //       return;
  //     }
  //     list.push(item);
  //   });
  //   return list;
  // }
  // addGroup(event: any) {
  //   this.InventGroupList = this.filterSearch();
  // }
