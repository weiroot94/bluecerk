import { Component, OnInit , ViewChild} from '@angular/core';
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

  roles=[
    {name :"Billing",href: "/main/billing" ,i:"fa fa-money"},
  {name :"Company Profile",href: "/company-profile", i:"fa fa-user fa fa-user-circle"} ,
  // {name :"Inventory",href:"/inventory",i:"fa fa-list"} ,
  {name :"Roles",href:"/roles",i:"fa fa-user fa"} ,
  // {name :"Add Brand",href:" this.brandDlg.open()",i:"fa fa-tag"} ,
  // {name :"Add Job",href:"/visitlist",i:"fa fa-user fa"} ,
  // {name :"Add Type",href:"/type",i:"fa fa-wrench"} ,
  {name :"",href:"",i:""} ,
 
]
add=[
{name :"Add Brand",click:"this.brandDlg.open()",i:"fa fa-tag"} ,
{name :"Add Job",click:"this.brandDlg.open()",i:"fa fa-user fa"} ,
{name :"Add Type",click:"this.brandDlg.open()",i:"fa fa-wrench"} ,
{name :"",href:"",i:""} ,

]
actionType = 0;
brandhovered:boolean;
typehovered:boolean;
grouphovered:boolean;
managerhovered:boolean;
technicianhovered:boolean;
customerhovered:boolean;
info: any = {};
name: any = '';
isAdmin = 0;
userType: any = '';
status=1;
searchOpt: any = {
    brand: '',
};

managerFrom: FormGroup;
public allBrandList: Array<any> = [];
public allTypeList: Array<any> = [];
public userList: Array<any> = [];
public brandList: Array<any> = [];
public manager: any = {
  FirstName: '',
  LastName: '',
  PhoneNumber: '',
  Email: '',
  Type: 1,
  list: [],
};
items = [{'id':1, 'name':'Maintenance'}, 
{'id':2, 'name': 'Repair'}, 
{'id':3, 'name': 'Diagnosis'},
{'id':4, 'name': 'Installation'},
{'id':5, 'name': 'Cleaning'},
];
countries:any='';
  constructor(    public colors: ColorsService,
    public http: Http,
    private route: ActivatedRoute,
    private router: Router,
    private userInfo: UserService,
    private storage: StorageService,
    private mdToast: ToasterService, fb: FormBuilder,) 
    {

      this.managerFrom = fb.group({
        'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
        'firstName': [null, Validators.required],
        'lastName': [null, Validators.required],
        'phoneNumber': [null],
    });
     }

  ngOnInit() {
  }
  navigate(url){
    window.location.href=url;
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

    let url;
    url = EnvVariables.SERVER_ADDR + EnvVariables.BRAND_LIST;
    this.http.post(url, params).subscribe(response => {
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
      } else {
          this.toast("Failed on loading types!", "failed");
      }
  }, error => {
      this.toast("Error on http request!", "failed");
  });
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

onConfirmBrand() {
  this.addBrandToServer();
  this.brandDlg.close();
}
onConfirmType() {
  this.addTypeToServer();
  this.typeDlg.close();
}
onCreateManager() {
  this.managerDlg.open();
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
onCancelManager() {

  this.managerFrom.reset();
  this.managerDlg.close();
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
  addTypeToServer() {
    let params = {
        UserId: this.userInfo.getUserInfo('id'),
        Token: this.userInfo.getUserInfo('token'),
        Name: this.name,
        UserType: this.userType,
    }


      let url;
      if(this.actionType == 0) {
          url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_TYPE;
      } else {
          url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_TYPE;
          params['TypeId'] = this.info.id;
      }
      console.log("PARAMS", params);

      this.http.post(url, params).subscribe(response => {
          let result = response.json();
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
  addBrand(event:any){
    this.brandList = this.filterSearch();
}

onCreateJobType(){
this.JobDlg.open();
}
onConfirmJobType(){
this.JobDlg.close();
}
onCancelJobType(){
    this.JobDlg.close();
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

onCreateTechnician(){
    console.log("onCreateTechnician");
}

onCancelTechnician(){
    console.log("onCancelTechnician");
}

}
