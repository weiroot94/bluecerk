import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { StorageService } from '../../shared/storage/storage.service';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
import { ApiProvider } from '../../service/api';
@Component({
    selector: 'app-admin',
    templateUrl: './admin.component.html',
    styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
    @ViewChild('brandDlg') brandDlg: ModalComponent;
    @ViewChild('typeDlg') typeDlg: ModalComponent;
    @ViewChild('managerDlg') managerDlg: ModalComponent;
    @ViewChild('JobDlg') JobDlg: ModalComponent;
    @ViewChild('techDlg') techDlg: ModalComponent;
    @ViewChild('groupDlg') groupDlg: ModalComponent;
    public config: ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
  
  custom_add:any;

  roles=[
        {name :"Billing",href: "/main/billing" ,i:"fa fa-money"},
        {name :"Company Profile",href: "/company-profile", i:"fa fa-user fa fa-user-circle"} ,
        {name :"Roles",href:"/roles",i:"fa fa-user fa"} ,
    ]
 add=[
        {name :"Add Brand",click:1,i:"fa fa-tag"} ,
        {name :"Add Job",click:2,i:"fa fa-user fa"} ,
        {name :"Add Group",click:3,i:"fa fa-user fa"} ,
        {name :"Add Equipment Type",click:4,i:"fa fa-wrench"} ,
        {name :"Add Manager",click:5,i:"fa fa-user fa"} ,
        {name :"Add Technician",click:6,i:"fa fa-wrench"} ,
        {name :"",click:"",i:""}      
    ]

actionType = 0;
equipmentType: any = '';
info: any = {};
name: any = '';
isAdmin = 0;
userType: any = '';
status=1;
groupInfo: any = {};
searchOpt: any = {
    brand: '',
    type:'',
    jobtype:'',
    groupname: ''
};
selTechManager: any = {"first_name":""};
managerFrom: FormGroup;
techFrom:FormGroup;
public listGroup: Array<any> = [];
public groupList: Array<any> = [];
public allBrandList: Array<any> = [];
public allTypeList: Array<any> = [];
public userList: Array<any> = [];
public brandList: Array<any> = [];
public typeList: Array<any> = [];
public jobList : Array<any> = [];
public techList : Array<any> = [];
public technicianList : Array<any> = [];
public techManagerList: Array<any> = [];

public manager: any = {
  FirstName: '',
  LastName: '',
  PhoneNumber: '',
  Email: '',
  Type: 1,
  list: [],
};
techManagerDict: any = {};
public tech: any = {
    FirstName: '',
    LastName: '',
    PhoneNumber: '',
    Email: '',
    Type: 1,
    list: [],
  };

items = [
    {'id':1, 'name':'Maintenance'}, 
    {'id':2, 'name': 'Repair'}, 
    {'id':3, 'name': 'Diagnosis'},
    {'id':4, 'name': 'Installation'},
    {'id':5, 'name': 'Cleaning'},
];
types:any='';
typename:any='';
    //new api
    title: any;
    jobTypeData: any;

    constructor(public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService, fb: FormBuilder, public apiProvider: ApiProvider) {
            this.equipmentType = 'HVAC';
                    this.managerFrom = fb.group({
                        'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
                        'firstName': [null, Validators.required],
                        'lastName': [null, Validators.required],
                        'phoneNumber': [null],
                    });
                    this.techFrom = fb.group({
                        'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
                        'firstName': [null, Validators.required],
                        'lastName': [null, Validators.required],
                        'phoneNumber': [null],
                    });
    }

    ngOnInit() {
    }
    navigate(url) {
        window.location.href = url;
    }

    onCreateManager() {
        this.managerDlg.open();
    }

    onCancelGroupAdd() {
        this.groupDlg.close();
    }

    onCancelBrand() {
        this.brandDlg.close();
    }

    onCancelType() {
        this.typeDlg.close();
    }

    onCreateBrand() {

        this.brandDlg.open();
    }
    onCreateType() {
        this.typeDlg.open();
    }
    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        };

        this.mdToast.pop(toast);
    }

    onCreateJobType() {
        this.JobDlg.open();
    }
    onConfirmJobType() {
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let params = {
            title: this.title
        }
        this.apiProvider.createJobType(params).subscribe(response => {
            console.log("jobtype", response);
            if (response['status'] == '1') {
                this.toast("Job type created successfully!", "success");
            } else if (response['status'] == '0') {
                this.toast("Parameters are missing!", "success");
            }
            this.JobDlg.close();
        })
    }
    onCancelJobType() {
        this.JobDlg.close();
    }

    onCreateTechnician() {
        this.techDlg.open();
        console.log("onCreateTechnician");
    }

    onCancelTechnician() {
        this.techDlg.close();
        console.log("onCancelTechnician");
    }
    onCreateGroup() {
        this.groupDlg.open();
    }

    OnClick(click) {
        if (click == 1) {
            this.onCreateBrand();
        }
        if (click == 2) {
            this.onCreateJobType();
        }
        if (click == 3) {
            this.onCreateGroup();

        }
        if (click == 4) {
            this.onCreateType();
        }
        if (click == 5) {
            this.onCreateManager();
        }
        if (click == 6) {
            this.onCreateTechnician();
        }
    }
        addBrand(event:any){
        this.brandList = this.filterSearch();
    }
    addEquipType(event:any){
        this.typeList = this.typefilterSearch();
    }
    addJobType(event :any){
        this.jobList =this.jobfilterSerach();
    }
    addGroup(event:any){
        this.listGroup = this.groupfilter();
    }
    filterSearch() {
                let list = [];
                this.allBrandList.map(item => {
                    if(this.searchOpt.brand.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.brand.toLowerCase()) == -1) {
                        return;
                    }
                    list.push(item);
                });
                return list;
            } 
        
            typefilterSearch(){
                let list = [];
                this.allTypeList.map(item => {
                if(this.searchOpt.type.length > 0 && item.typename.toLowerCase().indexOf(this.searchOpt.type.toLowerCase()) == -1){
                    return;
                }
                list.push(item);
                });
                return list;
            }
            jobfilterSerach(){
                let list = [];
                this.items.map(item => {
                if(this.searchOpt.jobtype.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.jobtype.toLowerCase()) == -1){
                    return;
                }
                list.push(item);
                });
                return list;
            }
            groupfilter(){
                let list = [];
                this.groupList.map(item => {
        
                    if(this.searchOpt.groupname.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.groupname.toLowerCase()) == -1) {
                        return;
                    }
        
                    list.push(item);
                });
        
                return list;
        
            }
                onConfirmBrand() {
        this.addBrandToServer();
        this.brandDlg.close();
    }
    addBrandToServer() {
                let params = {
        
                    UserId: this.userInfo.getUserInfo('id'),
                    Token: this.userInfo.getUserInfo('token'),
                    Name: this.name,
                }
                console.log(params);
        
                let url;
                if(this.actionType == 0) {
                    url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_BRAND;
                } else {
                    url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_BRAND;
                    params['BrandId'] = this.info.id;
                }
        
                this.http.post(url, params).subscribe(response => {
        
                    let result = response.json();
                    console.log(result);
                    if(result.Success == true) {
                        if(this.actionType == 0 ) {
                            this.toast("Success on add brand!", "success");
        
                        } else {
                            this.toast("Success on update brand!", "success");
                        }
                        this.refreshBrand();
        
                    } else {
                        if(this.actionType == 0) {
                            this.toast("Failed on add brand!", "danger");
                        } else {
                            this.toast("Failed on update brand!", "danger");
                        }
                    }
                    console.log(result);
                }, error => {
                    this.toast("Error on http request!", "failed");
                });
            }
            refreshBrand() {
                        let params = {
                            UserId: this.userInfo.getUserInfo('id'),
                            Token: this.userInfo.getUserInfo('token'),
                            Type :this.userInfo.getUserInfo('type'),
                            Mainadmin_id:this.userInfo.getUserInfo('mainadmin_id'),
                            LastId: 0,
                            Count: -1,
                        };
                        console.log("params",params);
                        let url;
                        url = EnvVariables.SERVER_ADDR + EnvVariables.BRAND_LIST;
                        this.http.post(url, params).subscribe(response => {
                            debugger;
                            let result = response.json();
                            if(result.Success == true) {
                                let list = result.Data;
                                list.map((brand, idx) => {
                                    brand['No'] = idx + 1;
                                });
                                this.allBrandList = list;
                                console.log("BRAND LIST", this.allBrandList);
                                this.brandList=list;
                
                            } else {
                                this.toast("Failed on loading brands!", "failed");
                            }
                        }, error => {
                            this.toast("Error on http request!", "failed");
                        });
                    }
                        onConfirmType() {
    this.addTypeToServer();
    this.typeDlg.close();
    }
    addTypeToServer() {
                let params = {
                    UserId: this.userInfo.getUserInfo('id'),
                    Token: this.userInfo.getUserInfo('token'),
                    Name: this.name,
                    UserType: this.userType,
                }
                console.log("brand param",params)
                let url;
                if(this.actionType == 0) {
                    debugger;
                    url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_TYPE;
                } else {
                    url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_TYPE;
                    params['TypeId'] = this.info.id;
                }
                console.log("PARAMS", params);
        
                this.http.post(url, params).subscribe(response => {
                    debugger
                    let result = response.json();
                    console.log("result",result);
                    if(result.Success == true) {
                        if(this.actionType == 0) {
                            this.toast("Success on add type!", "success");
                        } else {
                            this.toast("Success on update type!", "success");
                        }
                        this.refreshType();
                    } else {
                        if(this.actionType == 0) {
                            this.toast("Failed on add type!", "danger");
                        } else {
                            this.toast("Failed on update type!", "danger");
                        }
                    }
                    console.log(result);
                }, error => {
                    this.toast("Error on http request!", "failed");
                });
            }
            refreshType() {
                        let params = {
                            UserId: this.userInfo.getUserInfo('id'),
                            Token: this.userInfo.getUserInfo('token'),
                            Type :this.userInfo.getUserInfo('type'),
                            Mainadmin_id:this.userInfo.getUserInfo('mainadmin_id'),
                            LastId: 0,
                            Count: -1,
                        };
                
                        let url;
                        url = EnvVariables.SERVER_ADDR + EnvVariables.ALL_TYPE_LIST;
                        this.http.post(url, params).subscribe(response => {
                            let result = response.json();
                            if(result.Success == true) {
                                let list = result.Data;
                                list.map((type, idx) => {
                                    type['No'] = idx + 1;
                                });
                                this.allTypeList = list;
                                console.log("TYPE LIST", this.allTypeList);
                                this.typeList = list;
                            } else {
                                this.toast("Failed on loading types!", "failed");
                            }
                        }, error => {
                            this.toast("Error on http request!", "failed");
                        });
                   }
                   onConfirmGroupAdd() {

                            let params = {
                                UserId: this.userInfo.getUserInfo('id'),
                                Token: this.userInfo.getUserInfo('token'),
                                Name: this.groupInfo.Name
                            };
                    
                            let url;
                            if(this.actionType == 0) {
                                url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_GROUP;
                            } else {
                                url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_GROUP;            
                                params['GroupId'] = this.groupInfo.Id;
                            }
                            console.log(params);
                            this.http.post(url, params).subscribe(response => {
                                let result = response.json();
                                if(result.Success == true) {
                                    if(this.actionType == 0) {
                                        this.toast("Success on add group!", "success");
                                    } else {
                                        this.toast("Success on update group!", "success");
                                    }
                                    this.refreshgroupInfo();
                                } else {
                                    if(this.actionType == 0) {
                                        this.toast("Failed on add group!", "danger");
                                    } else {
                                        this.toast("Failed on update group!", "danger");
                                    }
                                }
                                console.log(result);
                            }, error => {
                                this.toast("Error on http request!", "failed");
                            });
                            this.groupDlg.close();
                        }
                        refreshgroupInfo() {
                                    debugger;
                                    let params = {
                                        UserId: this.userInfo.getUserInfo('id'),
                                        Token: this.userInfo.getUserInfo('token'),
                                        // Name: this.groupInfo.Name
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
                                            console.log("Group List-----",this.groupList)
                                            this.listGroup =list;
                                            console.log("Group List",this.listGroup)
                                        } else {
                                            this.toast("Failed on loading groups!", "failed");
                                        }
                                    }, error => {
                                        this.toast("Error on http request!", "failed");
                                    });
                                }
                                    checkValidation()
    {
        debugger;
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
        debugger;

    }
onConfirmManager() {
          let data = {
              UserId: this.userInfo.getUserInfo('id'),
              Token: this.userInfo.getUserInfo('token'),
              Email: this.manager.Email,
              FirstName: this.manager.FirstName,
              LastName: this.manager.LastName,
              PhoneNumber: this.manager.PhoneNumber,
              Type: this.manager.Type,
              Status:this.status
          };
    
          if(this.manager.Type == 1) {
              let count = this.manager.list.length;
              data['Count'] = count;
    
              for(var i = 0; i < count; i++) {
                  let brand = this.manager.list[i];
                  data['BrandId' + i] = brand.id;
              }
          } else {
              data['GymId'] = this.manager.list.id;
          }
    
          let url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_MANAGER;
          console.log(data);
          this.http.post(url, data).subscribe(response => {
              let result = response.json();
              console.log(result);
              if(result.Success == true) {
                  this.toast("Success on creating manager!", "success");
                  this.refreshInfo(1);
              } else {
                  this.toast("Failed on creating manager!", "danger");
              }
          }, error => {
              this.toast("Error on http request!", "danger");
          });
          this.managerDlg.close();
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

            } else {
                this.toast("Failed on loading users!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }
    onCancelManager() {

    this.managerFrom.reset();
    this.managerDlg.close();
    }
    checkTechValidatio(){
                for (let controller in this.techFrom.controls) {
                    debugger;
                    this.techFrom.get(controller).markAsTouched();
                }
                if(this.techFrom.invalid) {
                    debugger;
                    return false;
                }
                else
                {
                    debugger;
                    //this.onSignUpNow();
                    this.onConfirmTechnician();
                }
            }
            
    onConfirmTechnician(){
        if(this.tech.FirstName == '') {
            this.toast("Input valid first name!", "danger");
            return;
        }

        if(this.tech.LastName == '') {
            this.toast("Input valid last name!", "danger");
            return;
        }

        if(!this.validateEmail(this.tech.Email)) {
            this.toast("Input valid email!", "danger");
            return;
        }

        let data = {

            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            Email: this.tech.Email,
            FirstName: this.tech.FirstName,
            LastName: this.tech.LastName,
            PhoneNumber:this.tech.PhoneNumber,
            EquipmentType: this.equipmentType,
            TechManagerId: this.selTechManager.id,
            UserType: this.selTechManager.userType,
            Status:1

        };
        let url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_TECH;
        console.log(data);
        this.http.post(url, data).subscribe(response => {
            let result = response.json();
            console.log(result);
            if(result.Success == true) {
                this.toast("Success on creating technician!", "success");
                this.refreshTech();
            } else {
                this.toast("Failed on creating technician!", "danger");
            }
        }, error => {
            this.toast("Error on http request!", "danger");
        });
        this.techDlg.close();
    }
    validateEmail(email) {
        var re = /^(?:[a-z0-9!#$%&amp;'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&amp;'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/;
        return re.test(email);
    }
    refreshTech(){
                let params = {
                    UserId: this.userInfo.getUserInfo('id'),
                    Token: this.userInfo.getUserInfo('token'),
                    LastId: 0,
                    Count: -1,
                };
        
                let url;
                url = EnvVariables.SERVER_ADDR + EnvVariables.TECH_LIST;
                this.http.post(url, params).subscribe(response => {
                    debugger;
                    let result = response.json();
                    if(result.Success == true) {
                        let list = result.Data;
                        list.map((item, index) => {
                            list[index]['No'] = index + 1;
                            list[index]['name'] = item.firstName + ' ' + item.lastName;
                            list[index]['phonenumber'] = item.phoneNumber ;
                        });
                        this.techList = list;
                        // console.log(this.techList);
                        console.log("techList========", this.techList)
                        this.technicianList=list;
                    } else {
                        this.toast("Failed on loading techs!", "failed");
                    }
                }, error => {
                    this.toast("Error on http request!", "failed");
                });
            }
}










// =============================OLD CODE==================================================

// import { Component, OnInit , ViewChild} from '@angular/core';
// import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
// import { Http } from '@angular/http';
// import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
// import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
// import { StorageService } from '../../shared/storage/storage.service';
// import { ColorsService } from '../../shared/colors/colors.service';
// import { UserService } from '../../shared/users/user.service';
// import { EnvVariables } from '../../service/env-variables';
// import { Router } from '@angular/router';
// import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';
// import { CustomValidators } from 'ng2-validation';
// import { ApiProvider } from '../../service/api';
// @Component({
//   selector: 'app-admin',
//   templateUrl: './admin.component.html',
//   styleUrls: ['./admin.component.scss']
// })
// export class AdminComponent implements OnInit {
//   @ViewChild('brandDlg') brandDlg: ModalComponent;
//   @ViewChild('typeDlg') typeDlg: ModalComponent;
//   @ViewChild('managerDlg') managerDlg: ModalComponent;
//  @ViewChild('JobDlg') JobDlg: ModalComponent;
//  @ViewChild('techDlg') techDlg: ModalComponent;
//  @ViewChild('groupDlg') groupDlg: ModalComponent;
//  public config : ToasterConfig = new ToasterConfig({
//     positionClass: 'toast-bottom-right'
// });
//   custom_add:any;

//   roles=[
//         {name :"Billing",href: "/main/billing" ,i:"fa fa-money"},
//         {name :"Company Profile",href: "/company-profile", i:"fa fa-user fa fa-user-circle"} ,
//         {name :"Roles",href:"/roles",i:"fa fa-user fa"} ,
//     ]
//  add=[
//         {name :"Add Brand",click:1,i:"fa fa-tag"} ,
//         {name :"Add Job",click:2,i:"fa fa-user fa"} ,
//         {name :"Add Group",click:3,i:"fa fa-user fa"} ,
//         {name :"Add Equipment Type",click:4,i:"fa fa-wrench"} ,
//         {name :"Add Manager",click:5,i:"fa fa-user fa"} ,
//         {name :"Add Technician",click:6,i:"fa fa-wrench"} ,
//         {name :"",click:"",i:""}      
//     ]

// actionType = 0;
// equipmentType: any = '';
// info: any = {};
// name: any = '';
// isAdmin = 0;
// userType: any = '';
// status=1;
// groupInfo: any = {};
// searchOpt: any = {
//     brand: '',
//     type:'',
//     jobtype:'',
//     groupname: ''
// };
// selTechManager: any = {"first_name":""};
// managerFrom: FormGroup;
// techFrom:FormGroup;
// public listGroup: Array<any> = [];
// public groupList: Array<any> = [];
// public allBrandList: Array<any> = [];
// public allTypeList: Array<any> = [];
// public userList: Array<any> = [];
// public brandList: Array<any> = [];
// public typeList: Array<any> = [];
// public jobList : Array<any> = [];
// public techList : Array<any> = [];
// public technicianList : Array<any> = [];
// public techManagerList: Array<any> = [];

// public manager: any = {
//   FirstName: '',
//   LastName: '',
//   PhoneNumber: '',
//   Email: '',
//   Type: 1,
//   list: [],
// };
// techManagerDict: any = {};
// public tech: any = {
//     FirstName: '',
//     LastName: '',
//     PhoneNumber: '',
//     Email: '',
//     Type: 1,
//     list: [],
//   };

// items = [
//     {'id':1, 'name':'Maintenance'}, 
//     {'id':2, 'name': 'Repair'}, 
//     {'id':3, 'name': 'Diagnosis'},
//     {'id':4, 'name': 'Installation'},
//     {'id':5, 'name': 'Cleaning'},
// ];
// types:any='';
// typename:any='';

//   constructor(    public colors: ColorsService,
//     public http: Http,
//     private route: ActivatedRoute,
//     private router: Router,
//     private userInfo: UserService,
//     private storage: StorageService,
//     private mdToast: ToasterService, fb: FormBuilder,public apiProvider:ApiProvider) 
//     {
//         this.equipmentType = 'HVAC';
//         this.managerFrom = fb.group({
//             'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
//             'firstName': [null, Validators.required],
//             'lastName': [null, Validators.required],
//             'phoneNumber': [null],
//         });
//         this.techFrom = fb.group({
//             'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
//             'firstName': [null, Validators.required],
//             'lastName': [null, Validators.required],
//             'phoneNumber': [null],
//         });
//      }

//     ngOnInit() {
//         this.refreshBrand() ;
//         this.refreshType();
//         this.refreshgroupInfo();
//         this.items;
//         this.jobList =this.items;
//     }
//     navigate(url){
//         window.location.href=url;
//     }

//    refreshBrand() {
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             Type :this.userInfo.getUserInfo('type'),
//             Mainadmin_id:this.userInfo.getUserInfo('mainadmin_id'),
//             LastId: 0,
//             Count: -1,
//         };
//         console.log("params",params);
//         let url;
//         url = EnvVariables.SERVER_ADDR + EnvVariables.BRAND_LIST;
//         this.http.post(url, params).subscribe(response => {
//             debugger;
//             let result = response.json();
//             if(result.Success == true) {
//                 let list = result.Data;
//                 list.map((brand, idx) => {
//                     brand['No'] = idx + 1;
//                 });
//                 this.allBrandList = list;
//                 console.log("BRAND LIST", this.allBrandList);
//                 this.brandList=list;

//             } else {
//                 this.toast("Failed on loading brands!", "failed");
//             }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }
//     refreshType() {
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             Type :this.userInfo.getUserInfo('type'),
//             Mainadmin_id:this.userInfo.getUserInfo('mainadmin_id'),
//             LastId: 0,
//             Count: -1,
//         };

//         let url;
//         url = EnvVariables.SERVER_ADDR + EnvVariables.ALL_TYPE_LIST;
//         this.http.post(url, params).subscribe(response => {
//             let result = response.json();
//             if(result.Success == true) {
//                 let list = result.Data;
//                 list.map((type, idx) => {
//                     type['No'] = idx + 1;
//                 });
//                 this.allTypeList = list;
//                 console.log("TYPE LIST", this.allTypeList);
//                 this.typeList = list;
//             } else {
//                 this.toast("Failed on loading types!", "failed");
//             }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//    }
//     refreshTech(){
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             LastId: 0,
//             Count: -1,
//         };

//         let url;
//         url = EnvVariables.SERVER_ADDR + EnvVariables.TECH_LIST;
//         this.http.post(url, params).subscribe(response => {
//             debugger;
//             let result = response.json();
//             if(result.Success == true) {
//                 let list = result.Data;
//                 list.map((item, index) => {
//                     list[index]['No'] = index + 1;
//                     list[index]['name'] = item.firstName + ' ' + item.lastName;
//                     list[index]['phonenumber'] = item.phoneNumber ;
//                 });
//                 this.techList = list;
//                 // console.log(this.techList);
//                 console.log("techList========", this.techList)
//                 this.technicianList=list;
//             } else {
//                 this.toast("Failed on loading techs!", "failed");
//             }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }

//     refreshInfo(i) {
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             Type :this.userInfo.getUserInfo('type'),
//             LastId: 0,
//             Count: -1,
//             Status:i
//         };

//         let url;
//         url = EnvVariables.SERVER_ADDR + EnvVariables.MANAGER_LIST;
//         this.http.post(url, params).subscribe(response => {
//             let result = response.json();
//             if(result.Success == true) {
//                 let list = result.Data;
//                 console.log("Manager =========>");
//                 console.log(list);
//                 list.map((item, index) => {
//                     list[index]['No'] = index + 1;
//                     list[index]['name'] = item.firstName + ' ' + item.lastName;
//                 });
//                 this.userList = list;
//                 console.log("userList",this.userList);

//             } else {
//                 this.toast("Failed on loading users!", "failed");
//             }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }


//     refreshgroupInfo() {
//         debugger;
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             // Name: this.groupInfo.Name
//         };

//         console.log("Param", params);

//         let url = EnvVariables.SERVER_ADDR + EnvVariables.GROUP_LIST;
//         this.http.post(url, params).subscribe(response => {
//             debugger;
//             let result = response.json();
//             console.log(result);
//             if(result.Success == true) {
//                 let list = result.Data;
//                 list.map((item, index) => {
//                     list[index]['No'] = index + 1;
//                 });
//                 this.groupList = list;
//                 console.log("Group List-----",this.groupList)
//                 this.listGroup =list;
//                 console.log("Group List",this.listGroup)
//             } else {
//                 this.toast("Failed on loading groups!", "failed");
//             }
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }
//     onConfirmBrand() {
//     this.addBrandToServer();
//     this.brandDlg.close();
//     }
//     onConfirmType() {
//     this.addTypeToServer();
//     this.typeDlg.close();
//     }
//     onCreateManager() {
//     this.managerDlg.open();
//     }

//     checkValidation()
//     {
//         debugger;
//         for (let controller in this.managerFrom.controls) {
//             this.managerFrom.get(controller).markAsTouched();
//         }
//         if(this.managerFrom.invalid) {
//             return false;
//         }
//         else
//         {
//             //this.onSignUpNow();
//             this.onConfirmManager();
//         }
//         debugger;

//     }
//     checkTechValidatio(){
//         for (let controller in this.techFrom.controls) {
//             debugger;
//             this.techFrom.get(controller).markAsTouched();
//         }
//         if(this.techFrom.invalid) {
//             debugger;
//             return false;
//         }
//         else
//         {
//             debugger;
//             //this.onSignUpNow();
//             this.onConfirmTechnician();
//         }
//     }
//     onCancelManager() {

//     this.managerFrom.reset();
//     this.managerDlg.close();
//     }

//     addBrandToServer() {
//         let params = {

//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             Name: this.name,
//         }
//         console.log(params);

//         let url;
//         if(this.actionType == 0) {
//             url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_BRAND;
//         } else {
//             url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_BRAND;
//             params['BrandId'] = this.info.id;
//         }

//         this.http.post(url, params).subscribe(response => {

//             let result = response.json();
//             console.log(result);
//             if(result.Success == true) {
//                 if(this.actionType == 0 ) {
//                     this.toast("Success on add brand!", "success");

//                 } else {
//                     this.toast("Success on update brand!", "success");
//                 }
//                 this.refreshBrand();

//             } else {
//                 if(this.actionType == 0) {
//                     this.toast("Failed on add brand!", "danger");
//                 } else {
//                     this.toast("Failed on update brand!", "danger");
//                 }
//             }
//             console.log(result);
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }
//     addTypeToServer() {
//         let params = {
//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             Name: this.name,
//             UserType: this.userType,
//         }
//         console.log("brand param",params)
//         let url;
//         if(this.actionType == 0) {
//             debugger;
//             url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_TYPE;
//         } else {
//             url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_TYPE;
//             params['TypeId'] = this.info.id;
//         }
//         console.log("PARAMS", params);

//         this.http.post(url, params).subscribe(response => {
//             debugger
//             let result = response.json();
//             console.log("result",result);
//             if(result.Success == true) {
//                 if(this.actionType == 0) {
//                     this.toast("Success on add type!", "success");
//                 } else {
//                     this.toast("Success on update type!", "success");
//                 }
//                 this.refreshType();
//             } else {
//                 if(this.actionType == 0) {
//                     this.toast("Failed on add type!", "danger");
//                 } else {
//                     this.toast("Failed on update type!", "danger");
//                 }
//             }
//             console.log(result);
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//     }
//     onConfirmManager() {
//       let data = {
//           UserId: this.userInfo.getUserInfo('id'),
//           Token: this.userInfo.getUserInfo('token'),
//           Email: this.manager.Email,
//           FirstName: this.manager.FirstName,
//           LastName: this.manager.LastName,
//           PhoneNumber: this.manager.PhoneNumber,
//           Type: this.manager.Type,
//           Status:this.status
//       };

//       if(this.manager.Type == 1) {
//           let count = this.manager.list.length;
//           data['Count'] = count;

//           for(var i = 0; i < count; i++) {
//               let brand = this.manager.list[i];
//               data['BrandId' + i] = brand.id;
//           }
//       } else {
//           data['GymId'] = this.manager.list.id;
//       }

//       let url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_MANAGER;
//       console.log(data);
//       this.http.post(url, data).subscribe(response => {
//           let result = response.json();
//           console.log(result);
//           if(result.Success == true) {
//               this.toast("Success on creating manager!", "success");
//               this.refreshInfo(1);
//           } else {
//               this.toast("Failed on creating manager!", "danger");
//           }
//       }, error => {
//           this.toast("Error on http request!", "danger");
//       });
//       this.managerDlg.close();
//     }

//     onConfirmTechnician(){
//         if(this.tech.FirstName == '') {
//             this.toast("Input valid first name!", "danger");
//             return;
//         }

//         if(this.tech.LastName == '') {
//             this.toast("Input valid last name!", "danger");
//             return;
//         }

//         if(!this.validateEmail(this.tech.Email)) {
//             this.toast("Input valid email!", "danger");
//             return;
//         }

//         let data = {

//             UserId: this.userInfo.getUserInfo('id'),
//             Token: this.userInfo.getUserInfo('token'),
//             Email: this.tech.Email,
//             FirstName: this.tech.FirstName,
//             LastName: this.tech.LastName,
//             PhoneNumber:this.tech.PhoneNumber,
//             EquipmentType: this.equipmentType,
//             TechManagerId: this.selTechManager.id,
//             UserType: this.selTechManager.userType,
//             Status:1

//         };
//         let url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_TECH;
//         console.log(data);
//         this.http.post(url, data).subscribe(response => {
//             let result = response.json();
//             console.log(result);
//             if(result.Success == true) {
//                 this.toast("Success on creating technician!", "success");
//                 this.refreshTech();
//             } else {
//                 this.toast("Failed on creating technician!", "danger");
//             }
//         }, error => {
//             this.toast("Error on http request!", "danger");
//         });
//         this.techDlg.close();
//     }
//     validateEmail(email) {
//         var re = /^(?:[a-z0-9!#$%&amp;'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&amp;'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/;
//         return re.test(email);
//     }
//     onConfirmGroupAdd() {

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
//         console.log(params);
//         this.http.post(url, params).subscribe(response => {
//             let result = response.json();
//             if(result.Success == true) {
//                 if(this.actionType == 0) {
//                     this.toast("Success on add group!", "success");
//                 } else {
//                     this.toast("Success on update group!", "success");
//                 }
//                 this.refreshgroupInfo();
//             } else {
//                 if(this.actionType == 0) {
//                     this.toast("Failed on add group!", "danger");
//                 } else {
//                     this.toast("Failed on update group!", "danger");
//                 }
//             }
//             console.log(result);
//         }, error => {
//             this.toast("Error on http request!", "failed");
//         });
//         this.groupDlg.close();
//     }

//     onCancelGroupAdd() {
//         this.groupDlg.close();
//     }

//     onCancelBrand() {
//         this.brandDlg.close();
//     }

//     onCancelType() {
//         this.typeDlg.close();
//     }

//     onCreateBrand() {

//         this.brandDlg.open();
//     }
//     onCreateType() {
//         this.typeDlg.open();
//     }
//     public toast(text, type) {
//         var toast: Toast = {
//             type: type,
//             title: text,
//             showCloseButton: true
//         };

//         this.mdToast.pop(toast);
//     }
//     addBrand(event:any){
//         this.brandList = this.filterSearch();
//     }
//     addEquipType(event:any){
//         this.typeList = this.typefilterSearch();
//     }
//     addJobType(event :any){
//         this.jobList =this.jobfilterSerach();
//     }
//     addGroup(event:any){
//         this.listGroup = this.groupfilter();
//     }

//     onCreateJobType(){
//         this.JobDlg.open();
//     }
//     onConfirmJobType(){
//         this.JobDlg.close();
//     }
//     onCancelJobType(){
//         this.JobDlg.close();
//     }
//     filterSearch() {
//         let list = [];
//         this.allBrandList.map(item => {
//             if(this.searchOpt.brand.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.brand.toLowerCase()) == -1) {
//                 return;
//             }
//             list.push(item);
//         });
//         return list;
//     } 

//     typefilterSearch(){
//         let list = [];
//         this.allTypeList.map(item => {
//         if(this.searchOpt.type.length > 0 && item.typename.toLowerCase().indexOf(this.searchOpt.type.toLowerCase()) == -1){
//             return;
//         }
//         list.push(item);
//         });
//         return list;
//     }
//     jobfilterSerach(){
//         let list = [];
//         this.items.map(item => {
//         if(this.searchOpt.jobtype.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.jobtype.toLowerCase()) == -1){
//             return;
//         }
//         list.push(item);
//         });
//         return list;
//     }
//     groupfilter(){
//         let list = [];
//         this.groupList.map(item => {

//             if(this.searchOpt.groupname.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.groupname.toLowerCase()) == -1) {
//                 return;
//             }

//             list.push(item);
//         });

//         return list;

//     }
//     onCreateTechnician(){
//         this.equipmentType = "HVAC";

//         this.techDlg.open();

//         console.log("onCreateTechnician");
//     }

//     onCancelTechnician(){
//         this.techDlg.close();
//         console.log("onCancelTechnician");
//     }
//     onCreateGroup() {
//         this.actionType = 0;
//         this.groupInfo.Name = "";

//         this.groupDlg.open();
//     }

//     OnClick(click){
//         if(click==1){
//            this.onCreateBrand();
//         }
//         if(click == 2){
//             this.onCreateJobType();
//         }
//         if(click== 3){
//             this.onCreateGroup();

//         }
//         if(click== 4){
//             this.onCreateType();
//         }
//         if(click== 5){
//             this.onCreateManager();
//         }
//         if(click== 6){
//             this.onCreateTechnician();
//         }
//     }
// }