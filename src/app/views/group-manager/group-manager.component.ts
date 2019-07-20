import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';

import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { CustomValidators } from 'ng2-validation';
@Component({
    selector: 'app-group-manager',
    templateUrl: './group-manager.component.html',
    styleUrls: ['./group-manager.component.scss']
})
export class GroupManagerComponent {

    @ViewChild('addDlg') addDlg: ModalComponent;
    @ViewChild('addTechDlg') addTechDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;
    

    public userList: Array<any> = [];
    public config : ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
 
    group: any;
    searchOpt: any = {
        name: '',
        email: '',
    };
    searchOptTech: any = {
        name: '',
        email: '',
    };
    public manager: any = {
        FirstName: '',
        LastName: '',
        PhoneNumber: '',
        Email: '',
        Type: 1,
        list: [],
    };
    public allManagerList: Array<any> = [];
    public managerList: Array<any> = [];
    public allTechList: Array<any> = [];
    public techList: Array<any> = [];
    selManager: any = '';
    seltech: any = '';
    selGroupMember: any = '';
    managerFrom: FormGroup;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        fb: FormBuilder,
    ) {
    console.log("selfManager",this.selManager);
        this.group = this.storage.getValue('SEL_GROUP');
        if(this.group) {
            this.refreshInfo();
            this.getTechManagerList();
            this.getTechList();
        } else {
            this.router.navigate(['/manager-group']);
        }
        this.managerFrom = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'firstName': [null, Validators.required],
            'lastName': [null, Validators.required],
            'phoneNumber': [null],
        });
    }

    refreshInfo() {
        //debugger;
        //console.log("group manage params here ===================================================>");
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            GroupId: this.group.id,
            Email:this.selManager.email,
            Name:this.selManager.name,
            MemberId:this.selManager.id,
            ManagerId:this.userInfo.getUserInfo('id'),
            LastId: 0,
            Count: -1,
        };
        console.log("group manage params here ===================================================>");
        console.log("Param", params);

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.GROUP_MANAGER_LIST;
        this.http.post(url, params).subscribe(response => {
            debugger;
            let result = response.json();
            console.log("result of detail member group is here====================",result);
            if(result.Success == true) {
                let list = result.Data;
                list.map((item, index) => {
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.firstName + ' ' + item.lastName;
                });
                //this.groupList = list;
                this.userList = list;
                console.log(list);
            } else {
                this.toast("Failed on loading users!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    getTechManagerList() {
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            AdminId: this.userInfo.getUserInfo('id'),
            GroupId: this.group.id,
            Email:this.selManager.email,
            Name:this.selManager.name,
            // MemberId:this.userInfo.getUserInfo('id'),
            ManagerId:this.userInfo.getUserInfo('id'),
            MemberId:this.selManager.id,
            
            LastId: 0,
            Count: -1,
        };

        let url = EnvVariables.SERVER_ADDR + EnvVariables.MANAGER_LIST;
        this.http.post(url, params).subscribe(response => {
           debugger;
            console.log("12222manager================================");
            let result = response.json();
            if(result.Success == true) {
                let list = result.Data;
                console.log("12222manager================================",list);
                list.map((item, index) => {
                    debugger;
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.firstName + ' ' + item.lastName;
                });
                this.allManagerList = list;
                this.managerList = this.filterSearch();
                console.log("manager================================",list);
            } else {
                this.toast("Failed on loading users!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    getTechList() {

        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            AdminId: this.userInfo.getUserInfo('id'),
            GroupId: this.group.id,
            LastId: 0,
            Count: -1,
        };

        let url = EnvVariables.SERVER_ADDR + EnvVariables.COMPANY_TECH_LIST;
        this.http.post(url, params).subscribe(response => {
            let result = response.json();
            if(result.Success == true) {
                let list = result.Data;
                list.map((item, index) => {
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.firstName + ' ' + item.lastName;
                });
                this.allTechList = list;
                this.techList = this.filterSearchTech();
                console.log("tech================================",list);
            } else {
                this.toast("Failed on loading users!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }
    
    filterSearch() {
        let list = [];
        this.allManagerList.map(item => {
            if(this.searchOpt.name.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.name.toLowerCase()) == -1) {
                return;
            }

            if(this.searchOpt.email.length > 0 && item.email.toLowerCase().indexOf(this.searchOpt.email.toLowerCase()) == -1) {
                return;
            }

            list.push(item);
        });

        return list;
    }

    filterSearchTech() {
        let list = [];
        this.allTechList.map(item => {
            if(this.searchOptTech.name.length > 0 && item.name.toLowerCase().indexOf(this.searchOptTech.name.toLowerCase()) == -1) {
                return;
            }

            if(this.searchOptTech.email.length > 0 && item.email.toLowerCase().indexOf(this.searchOptTech.email.toLowerCase()) == -1) {
                return;
            }
            list.push(item);
        });

        return list;
    }


    onChangeValue(type, value) {
        if(value) {
            this.searchOpt[type] = value;
        }
        this.allManagerList = this.filterSearch();
    }

    onChangeValueTech(type, value) {
        if(value) {
            this.searchOptTech[type] = value;
        }
        this.allTechList = this.filterSearchTech();
    }

    onSelectManager(item) {
        this.selManager = item;
    }

    onSelectTech(item) {
        this.seltech = item;
    }

    onCreateManager() {
        this.addDlg.open();
    }

    onCreateTech() {
        this.addTechDlg.open();
    }

    onCancelManager() {
        this.addDlg.close();
        this.managerFrom.reset();
    }

    onCancelTech() {
        this.addTechDlg.close();
    }

    onConfirmManager() {
        debugger;
        console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");

        // if(this.selManager == '') {
        //     this.toast("Input select manager!", "danger");
        //     return;
        // }
        if(!this.selManager.id) {
            this.toast("Input select manager!", "danger");
            return;
        }

        console.log("checking for the manager group details section===============================");

        let data = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            GroupId: this.group.id,
            Email :this.selManager.email,
            MemberId:this.selManager.id,
            Name:this.selManager.name,
            // MemberId:this.userInfo.getUserInfo('id')
             ManagerId: this.userInfo.getUserInfo('id'),
            
            
        };
        console.log("the manager group details are here=======================", data);

        let url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_GROUP_MANAGER;
        console.log(data);
        this.http.post(url, data).subscribe(response => {
            debugger;
            // let result = response.json();
            // console.log("result================================", result);
            let t= response.text();
            console.log("ttttttttttttttttttttttttttttttttttt===================",t);
            // let result = response.json();
            // console.log(result);
            if(response.statusText== "OK") {
                this.toast("Success on creating manager!", "success");
                this.refreshInfo();
                this.getTechManagerList();
                // this.getTechList();
            } else {
                this.toast("Failed on creating manager!", "danger");
            }
        }, error => {
            this.toast("Error on http request!", "danger");
        });
        this.addDlg.close();
    }

    onConfirmTech() {
        if(!this.seltech.id) {
            this.toast("Input select technicion!", "danger");
            return;
        }

        let data = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            GroupId: this.group.id,
            ManagerId: this.userInfo.getUserInfo('id'),
        };  

        let url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_GROUP_MANAGER;
        console.log(data);
        this.http.post(url, data).subscribe(response => {
            debugger;
            // let result = response.json();
            // console.log(result);
            // if(result.Success == true) {
            if(response.statusText== "OK") {
                this.toast("Success on creating technician!", "success");
                this.refreshInfo();
                // this.getTechManagerList();
                this.getTechList();
            } else {
                this.toast("Failed on creating technician!", "danger");
            }
        }, error => {
            this.toast("Error on http request!", "danger");
        });
        this.addTechDlg.close();
    }

    onDelete(item) {
        this.selGroupMember = item;
        this.confirmDlg.open();
    }

    onConfirmDelete() {
        this.confirmDlg.close();

        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            GroupMemberId: this.selGroupMember.id,
        };

        console.log("DELETE Group Member",params);

        let url = EnvVariables.SERVER_ADDR + EnvVariables.DELETE_GROUP_MANAGER;

        this.http.post(url, params).subscribe(response => {
            let result = response.json();
            console.log(result);
            if(result.Success == true) {
                this.toast("Success on delete manager!", "success");
                this.refreshInfo();
            } else {
                this.toast("Failed on add delete manager!", "danger");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    onCancelDelete() {
        this.confirmDlg.close();        
    }

    formatDate(date) {
        let time = new Date(date);
        let year = time.getFullYear();
        let month = time.getMonth() + 1;
        let day = time.getDate();
        let hr: any = time.getHours();
        let min: any = time.getMinutes();
        let pm = 'AM';
        if(hr > 11) {
            pm = 'PM';
            hr = hr == 12 ? hr : hr - 12;
        }
        
        hr = hr > 9 ? '' + hr : '0' + hr;
        min = min > 9 ? '' + min : '0' + min;
        let dateStr = month + "/" + day + "/" + year + " " + hr + ":" + min + " " + pm;
        return dateStr;
    }

    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        };
        
        this.mdToast.pop(toast);
    }
    checkValidation()
    {
        for (let controller in this.managerFrom.controls) {
            this.managerFrom.get(controller).markAsTouched();
          }
          if(this.managerFrom.invalid) {
              return false;
          }
         else
        {
            //this.onSignUpNow();
            this.onConfirmManager();
        }
    }
    onDetailGroup(item) {
        this.storage.setValue('SEL_GROUP', item);
        console.log("item",item)
        this.router.navigate(['/main/group-manager']);
    }
}
