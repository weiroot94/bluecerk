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
    selector: 'app-group',
    templateUrl: './group.component.html',
    styleUrls: ['./group.component.scss']
})
export class GroupComponent {
    @ViewChild('groupDlg') groupDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;
    groupId: any;
    groupName: any;
    actionType = 0;
    groupInfo: any = {};
    isAdmin = 0;
    
    public listGroup: Array<any> = [];
 
    public selGroupIdx: any = null;


    // dynamic 
    managerName: any;
    grouplist: [];
    list: any = [];
    public config: ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
//new api
title:any;
groupData:any;
public groupList: Array<any> = [];
searchOpt: any = {
    name: '',
};
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        private apiProvider: ApiProvider
    ) {
        // //this.refreshInfo();
        // this.isAdmin = this.userInfo.getUserInfo('type');
       this.getGroups();
    }

    getGroups(){
        this.apiProvider.apitoken =JSON.parse(this.userInfo.getUserData('token'))

        this.apiProvider.getGroups().subscribe(response=>{
            console.log("Get Group  Response",response);
            if(response['status']== 1){
                this.groupData = response['groups'];
                this.groupList = this.groupData;

            }
        })
    }
    onCreateGroup() {
        this.actionType = 0;
        this.groupInfo.Name = "";
        this.groupInfo.managerName = "";
        this.groupDlg.open();
    }
    onConfirmAdd() {
        this.apiProvider.apitoken =JSON.parse(this.userInfo.getUserData('token'))
        let param={
            title: this.title
        }
        this.apiProvider.createGroup(param).subscribe(response=>{
            console.log("Group  Response",response);
            if(response['status']== 1){
                this.toast("Group created successfully.",'Success');
                this.getGroups();
            }else{
                this.toast("All fields required.",'Failed');
            }
        })
        this.groupDlg.close();


        // // this.groupList=[ { managerName :this.groupInfo.managerName,groupName : this.groupInfo.Name }]
        // this.list = { managerName: this.groupInfo.managerName, groupName: this.groupInfo.Name };
        // this.groupList.push(this.list);
        // this.storage.setValue("grouplist", this.groupList)

    }
    refreshInfo() {
        if (this.storage.getValue('grouplist') != undefined)
            this.groupList = this.storage.getValue('grouplist')
    }

    onCancelAdd() {
        this.groupDlg.close();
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
        this.groupData.map(item => {

            if(this.searchOpt.name.length > 0 && item.title.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
                return;
            }

            list.push(item);
        });

        return list;
    }
    onChangeSearchValue(name, value) {
        if(value) {
            this.searchOpt[name] = value;
        }
    // Do Search function..
        this.groupList = this.filterSearch();
    }
    Delete(_id){
        this.apiProvider.apitoken =JSON.parse(this.userInfo.getUserData('token'))
        let param={
            groupId: _id
        }
        this.apiProvider.deleteGroup(param).subscribe(response=>{
            console.log(" Delete Group  Response",response);
            if(response['status']== 1){
                this.toast("Group deleted successfully",'Success');
                this.getGroups();
            }
        })

    }
    //    refreshInfo()
    //    {
    //        this.storage.setValue("grouplist",this.groupList)

    //       this.grouplist= this.storage.getValue('grouplist')
    //         //  this.groupList = this.grouplist
    //    }
    //     refreshInfo() {
    //         let params = {
    //             UserId: this.userInfo.getUserInfo('id'),
    //             Token: this.userInfo.getUserInfo('token'),
    //         };
    //         let url = EnvVariables.SERVER_ADDR + EnvVariables.GROUP_LIST;
    //         this.http.post(url, params).subscribe(response => {
    //             let result = response.json();
    //             if(result.Success == true) {
    //                 let list = result.Data;
    //                 list.map((item, index) => {
    //                     list[index]['No'] = index + 1;
    //                 });
    //                 this.groupList = list;
    //                 this.listGroup =list;
    //             } else {
    //                 this.toast("Failed on loading groups!", "failed");
    //             }
    //         }, error => {
    //             this.toast("Error on http request!", "failed");
    //         });
    //     }

    //     // onDetailGroup(item) {
    //     //     this.storage.setValue('SEL_GROUP', item);
    //     //     this.router.navigate(['/main/group-equipment']);
    //     // }

    //     onDeleteGroup(evt, item) {
    //         evt.stopPropagation();
    //         this.groupInfo.Id = item.id;
    //         this.confirmDlg.open();
    //     }

    //     onMembers(evt, item) {
    //         evt.stopPropagation();
    //         this.storage.setValue('SEL_GROUP', item);
    //         this.groupId=item.id
    //         this.groupName = item.group_name
    //         // this.router.navigate(['/main/group-equipment']);
    //          this.router.navigate(['/main/grouptechnicianlist',{'id':this.groupId,'groupName':this.groupName}]);
    //     }

    //     onCreateGroup() {
    //         this.actionType = 0;
    //         this.groupInfo.Name = "";

    //         this.groupDlg.open();
    //     }

    //     onEditGroup(evt, item) {
    //         evt.stopPropagation();
    //         this.actionType = 1;
    //         this.groupInfo.Id = item.id;
    //         this.groupInfo.Name = item.group_name;
    //         this.groupDlg.open();
    //     }

    //     onConfirmAdd() {
    //         this.groupDlg.close();

    //         let params = {
    //             UserId: this.userInfo.getUserInfo('id'),
    //             Token: this.userInfo.getUserInfo('token'),
    //             Name: this.groupInfo.Name
    //         };

    //         let url;
    //         if(this.actionType == 0) {
    //             url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_GROUP;
    //         } else {
    //             url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_GROUP;            
    //             params['GroupId'] = this.groupInfo.Id;
    //         }
    //         this.http.post(url, params).subscribe(response => {
    //             let result = response.json();
    //             if(result.Success == true) {
    //                 if(this.actionType == 0) {
    //                     this.toast("Success on add group!", "success");
    //                 } else {
    //                     this.toast("Success on update group!", "success");
    //                 }
    //                 this.refreshInfo();
    //             } else {
    //                 if(this.actionType == 0) {
    //                     this.toast("Failed on add group!", "danger");
    //                 } else {
    //                     this.toast("Failed on update group!", "danger");
    //                 }
    //             }
    //         }, error => {
    //             this.toast("Error on http request!", "failed");
    //         });
    //     }

    //     onCancelAdd() {
    //         this.groupDlg.close();
    //     }

    //     onConfirmDelete() {
    //         this.confirmDlg.close();

    //         let params = {
    //             UserId: this.userInfo.getUserInfo('id'),
    //             Token: this.userInfo.getUserInfo('token'),
    //             GroupId: this.groupInfo.Id,
    //         };

    //         let url = EnvVariables.SERVER_ADDR + EnvVariables.DELETE_GROUP;

    //         this.http.post(url, params).subscribe(response => {
    //             let result = response.json();
    //             if(result.Success == true) {
    //                 this.toast("Success on delete group!", "success");
    //                 this.refreshInfo();
    //             } else {
    //                 this.toast("Failed on add delete!", "danger");
    //             }
    //         }, error => {
    //             this.toast("Error on http request!", "failed");
    //         });
    //     }

    //     onCancelDelete() {
    //         this.confirmDlg.close();        
    //     }

    //     onReportGroup(item) {
    //         let group = item;
    //         this.storage.setValue('REPORT_ID', group.id);
    //         this.storage.setValue('REPORT_FLAG', 'GROUP');
    //         this.storage.setValue('REPORT_NAME', group.name);
    //         this.router.navigate(['/main/report']);
    //     }

    //     public toast(text, type) {
    //         var toast: Toast = {
    //             type: type,
    //             title: text,
    //             showCloseButton: true
    //         };

    //         this.mdToast.pop(toast);
    //     }

    //  Inventory(item){
    //     this.storage.setValue('SEL_GROUP', item);
    //     this.groupId=item.id
    //     // this.router.navigate(['/main/group-equipment']);
    //      this.router.navigate(['/main/groupinventorylist',{'id':this.groupId}]);
    //  }
    //  getId(){
    //      return this.groupId;
    //  }
}
