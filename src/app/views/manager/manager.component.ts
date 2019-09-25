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
import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';
@Component({
    selector: 'app-manager',
    templateUrl: './manager.component.html',
    styleUrls: ['./manager.component.scss']
})
export class ManagerComponent {

    @ViewChild('addDlg') addDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;


    public userList: Array<any> = [];
    public managerList: Array<any> = [];
    public config : ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    name: any = '';
    searchOpt: any = {
        managername: '',
    };

    public items: any = [];
    public manager: any = {
        FirstName: '',
        LastName: '',
        PhoneNumber: '',
        Email: '',
        Type: 1,
        list: [],
    };
    public managerTypes = [
        "Manufacturer",
        "Gym Owner"
    ];
    status=1;
    isAdmin=0;
    public gymList = [];
    public brandList = [];
    managerFrom: FormGroup;
    phoneMask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/];

    // new api
     email:'';
     password:'';
     firstName:'';
     lastName:'';
     phone:'';
     managerData:'';
     userdata:any;
     role:any;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        fb: FormBuilder,private location: Location,
        public apiProvider:ApiProvider
    ) {
//this.refreshInfo(1);
this.getManager();
        //this.refreshGymList();
        //this.refreshBrandList();

        this.managerFrom = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'firstName': [null, Validators.required],
            'lastName': [null, Validators.required],
            'password': [null, Validators.required],
            'phone': [null, Validators.required],
        });
        this.isAdmin = this.userInfo.getUserInfo('type');
        console.log("isAdmin",this.isAdmin)
        this.userdata=JSON.parse(this.userInfo.getUserData('userInfo'));
        console.log("userInfo==",this.userdata)
        this.role=this.userdata['permissions']['role'];
        console.log("role",this.role)
    }

    //new api
    getManager(){
        this.apiProvider.apitoken=JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getManager().subscribe(response =>{
            console.log("manager response data",response)
            if(response['status']=='1'){
                this.managerData =response['users'];
            }else if(response['status']=='0'){
                this.toast("You are not authorized for this action. Please contact admin for more details!", "failed");
            }
            
        })
    }

    refreshInfo(i) {
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            Type :this.userInfo.getUserInfo('type'),
            LastId: 0,
            Count: -1,
            Status:i
        };

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.MANAGER_LIST;
        this.http.post(url, params).subscribe(response => {
            let result = response.json();
            if(result.Success == true) {
                let list = result.Data;
                console.log("Manager =========>");
                console.log(list);
                list.map((item, index) => {
                    list[index]['No'] = index + 1;
                    list[index]['name'] = item.firstName + ' ' + item.lastName;
                });
                this.userList = list;
                console.log("userList",this.userList);
                this.managerList = list;
                console.log("managerlist--1",this.managerList)
            } else {
                this.toast("Failed on loading users!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    refreshGymList() {
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            LastId: 0,
            Count: -1,
        };

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.GYM_LIST;
        this.http.post(url, params).subscribe(response => {
            let result = response.json();
            if(result.Success == true) {
                let list = [];
                result.Data.map((item, index) => {
                    list.push({
                        id: item.id,
                        text: item.name,
                    });
                });
                this.gymList = list;
                console.log("GYM LIST", this.gymList);
            } else {
                this.toast("Failed on loading gyms!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    refreshBrandList() {
        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            LastId: 0,
            Count: -1,
        };

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.BRAND_LIST;
        this.http.post(url, params).subscribe(response => {
            let result = response.json();
            if(result.Success == true) {
                let list = [];
                result.Data.map((item, idx) => {
                    list.push({
                        id: item.id,
                        text: item.name,
                    });
                });
                this.brandList = list;
                console.log("BRAND LIST", this.brandList);
            } else {
                this.toast("Failed on loading brands!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    onCreateManager() {
        this.router.navigate(['/newuser']);
        // this.addDlg.open();
    }

    onChangeType(value) {
        this.manager.Type = value;
        this.manager.list = [];
    }

    public refreshList(value: any): void {
        this.manager.list = value;
    }

    onCancelManager() {

        this.managerFrom.reset();
        this.addDlg.close();
    }

    onConfirmManager() {
                    // if(this.manager.FirstName == '') {
                    //     this.toast("Input valid first name!", "danger");
                    //     return;
                    // }

                    // if(this.manager.LastName == '') {
                    //     this.toast("Input valid last name!", "danger");
                    //     return;
                    // }

                    // if(!this.validateEmail(this.manager.Email)) {
                    //     this.toast("Input valid email!", "danger");
                    //     return;
                    // }

        // let data = {
        //     UserId: this.userInfo.getUserInfo('id'),
        //     Token: this.userInfo.getUserInfo('token'),
        //     Email: this.manager.Email,
        //     FirstName: this.manager.FirstName,
        //     LastName: this.manager.LastName,
        //     PhoneNumber: this.manager.PhoneNumber,
        //     Type: this.manager.Type,
        //     Status:this.status
        // };

        // if(this.manager.Type == 1) {
        //     let count = this.manager.list.length;
        //     data['Count'] = count;

        //     for(var i = 0; i < count; i++) {
        //         let brand = this.manager.list[i];
        //         data['BrandId' + i] = brand.id;
        //     }
        // } else {
        //     data['GymId'] = this.manager.list.id;
        // }

        // let url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_MANAGER;
        // console.log(data);
        // this.http.post(url, data).subscribe(response => {
        //     let result = response.json();
        //     console.log(result);
        //     if(result.Success == true) {
        //         this.toast("Success on creating manager!", "success");
        //         this.refreshInfo(1);
        //     } else {
        //         this.toast("Failed on creating manager!", "danger");
        //     }
        // }, error => {
        //     this.toast("Error on http request!", "danger");
        // });


        //new api
          this.apiProvider.apitoken=JSON.parse(this.userInfo.getUserData('token'))
          let params ={
              email:this.email,
              password:this.password,
              firstName:this.firstName,
              lastName:this.lastName,
              phone:this.phone
          }
          this.apiProvider.createManager(params).subscribe(response =>{
              console.log("manager response",response)
              if(response['status']=='1'){
                this.toast("Success on creating manager!", "success");
                this.getManager();
              }
              if(response['status']=='0'){
                this.toast("Parameters missing!", "danger");
              }
          })

        this.addDlg.close();
    }

    validateEmail(email) {
        var re = /^(?:[a-z0-9!#$%&amp;'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&amp;'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/;
        return re.test(email);
    }

    onDelete(item) {
        this.manager = item;
        this.confirmDlg.open();
    }

    onConfirmDelete() {
        this.confirmDlg.close();
        debugger;
        console.log(this.manager.status);
         if(this.manager.status==0){
            debugger;
            this.manager.status=1;
         }
         else{   
            this.manager.status=0;
         }   
         console.log(this.manager.status);   

        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            ManagerId: this.manager.id,
            Status:1
        };

        console.log(params);

        let url = EnvVariables.SERVER_ADDR + EnvVariables.DELETE_MANAGER;

        this.http.post(url, params).subscribe(response => {
            debugger;
            let result = response.json();  
            console.log(result);
            if(result.Success == true) {
                this.toast("Manager Updated Sucessfully!", "success");
                this.refreshInfo(this.manager.status);
            } else {
                this.toast("Failed to Update Manager !", "danger");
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
    filterSearch() {
        let list = [];
        this.userList.map(item => {
            if(this.searchOpt.managername.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.managername.toLowerCase()) == -1) {
                return;
            }
            list.push(item);
        });
        return list;
    }
    onChangeSearchValue(managername, value) {
        if(value) {
            this.searchOpt[managername] = value;
        }
        console.log("SEARCH OPT", this.searchOpt);
        // Do Search function..
        this.managerList = this.filterSearch();
        console.log("maangerlist",this.managerList)
    }
}