import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Http, Headers } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
// import { navItems, navTech , navItemsTechManager, navItemsGym, navItemsManufacture/*, navMainItems*/} from '../../_nav';
import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';
import { Theme } from '@fullcalendar/core';

@Component({
  selector: 'app-rolemanagerlist',
  templateUrl: './rolemanagerlist.component.html',
  styleUrls: ['./rolemanagerlist.component.scss']
})
export class RolemanagerlistComponent  {
  @ViewChild('addDlg',{static:false}) addDlg: ModalComponent;
  @ViewChild('confirmDlg',{static:false}) confirmDlg: ModalComponent;
  @ViewChild('confirmDeleteDlg',{static:false}) confirmDeleteDlg: ModalComponent;

  public userList: Array<any> = [];

  public items: any = [];
  public itemuser:any =[];
  public managerList: Array<any> = [];
  public techList:any=[];
  public navItems :any;
  public managername :any;
  searchOpt: any = {
    managername: '',
};


managerData:any;
managerSelectData:any
managerPermission:any;
managerId:any;
ManagerId:any;
checked:boolean=true;
managerValue:any;
checkedValue:any=[];
OnPermission:any=[];
OffPermission:any=[];
  public config : ToasterConfig = new ToasterConfig({
    positionClass: 'toast-bottom-right'
});

  constructor(
      public colors: ColorsService,
      public http: Http,
      private route: ActivatedRoute,
      private router: Router,
      private userInfo: UserService,
      private storage: StorageService,
      private mdToast: ToasterService,
      fb: FormBuilder,
      private location: Location,
      public apiProvider : ApiProvider
  ) {
      this.getManagerPermission();
      this.getManager();
      
        // if(this.userInfo.getUserInfo('type')== 1)
        // {
        // this.navItems= navItemsTechManager;
        // }
        // else if(this.userInfo.getUserInfo('type') == 6)
        // {
        // this.navItems = navItemsManufacture;
        // }
        // else if(this.userInfo.getUserInfo('type') == 2 ||this.userInfo.getUserInfo('type') == 5)
        // {
        // this.navItems = navItemsGym;
        // }
        // else if(this.userInfo.getUserInfo('type') == 0){
        // this.navItems = navTech;
        // }else if(this.userInfo.getUserInfo('type') == -1){
        // this.navItems = navTech;//navMainItems;
        // }
        // else{
        // this.navItems = navItems;
        // }  
        // for(let i = 0; i<this.navItems.length; i++){
        //     if(!this.navItems[i].title)
        //     {  
        //         this.items.push(this.navItems[i]);
        //     }
        // }
       
    }

    isChecked(item){

        // console.log(item);
        // console.log(this.checkedValue);
       
        return  this.checkedValue.includes(item);
    }

    getSelectedValue(){

        console.log("ManagedSelectedData",this.managerSelectData);
        this.managerValue=this.managerSelectData
        this.checkedValue=this.managerValue['extraPermissions']['on']
        //console.log("string data",this.checkedValue.toString())
        this.OnPermission = this.managerValue['extraPermissions']['on']
        console.log("ALL PERMISSIONS", this.managerPermission['on'])
        console.log("GIVEN PERMISSION", this.OnPermission)
        console.log(this.OnPermission.includes(10));
        
        let that = this;
        this.OffPermission = this.managerPermission['on'].filter( function( el ) {
            return that.OnPermission.indexOf( el ) < 0;
        });

        console.log("OFF PEMRISSIONS", this.OffPermission);

        console.log("Value checked",this.checkedValue)
    }
    getManager() {
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getManager().subscribe(response => {
            console.log("Manager",response)
            if (response['status'] == '1') {
                this.managerData = response['users'];
                this.managerList = this.managerData;
            } 
        })
    }
    getManagerPermission(){
       
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        this.apiProvider.getManagerPermission().subscribe(response =>{
            console.log("Manager Permission",response);
            if (response['status'] == '1') {
                this.managerPermission = response['permissions']; 
                //this.OffPermission= response['permissions']; 
            } 
        })
    }
    updateUserPermissions(){
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        let param={
            employeeId:this.managerId,
            onPermissions:this.OnPermission.toString(),
            offPermissions :this.OffPermission.toString()

        }
        console.log("param",param)
        this.apiProvider.upDateUserPermissions(param).subscribe(response =>{
            console.log("Manager Permission",response);
            if (response['status'] == '1') {
                this.toast(response['message'],'success');
                this.getManagerPermission(); 
                
            } else{
                this.toast(response['message'],'failed');
            }
        })
    }
    callChecked(item){
        let that =this;
        console.log("i",item);
        if(!this.OnPermission.includes(item)){
            this.OnPermission.push(item);
        }else{
            //this.OnPermission.splice(item,1); 
            //this.OnPermission.pop(item);
            this.OnPermission = this.OnPermission.filter( function( el ) {
                return that.OnPermission.indexOf( el ) < 0;
            });

        }
        
        console.log("checkedData",this.OnPermission)
        console.log("checkedValue",this.checkedValue)

        // let that = this;
        this.OffPermission = this.managerPermission['on'].filter( function( el ) {
            return that.OnPermission.indexOf( el ) < 0;
        });
        console.log("Value checked",this.OffPermission)

    }
    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        }
        this.mdToast.pop(toast);
    }
    selectEmployee(name) {
        console.log("employee bnameeee", name);
        if(name) {
            var id = this.managerData.find(x => x.profile.displayName == name);
            this.managerSelectData=id;
            console.log("managerSelectData",this.managerSelectData)
            this.managerId = id._id;
            this.getSelectedValue();
            console.log("manager iIDdddddd", id._id);
        }else{
            //this.getSelectedValue();
            this.checkedValue=this.managerPermission['off']
            this.OffPermission = this.managerPermission['on'].filter( ( el ) =>{
                return this.managerPermission['off'].indexOf( el ) < 0;
            });
            console.log("OFF PERMISSiONS", this.OffPermission)
        }
       
        
        
        
    }
    filterSearch() {
      let list = [];
      /*this.userList.map(item => {

          if(this.searchOpt.managername.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.managername.toLowerCase()) == -1) {
              return;
          }

          list.push(item);
      });

      return list;*/
      console.log("USER LIST");
      console.log(this.userList);
      return list;
    }
    onChangeSearchValue(managername, value) {
        if(value) {
            this.searchOpt[managername] = value;
        }
        // Do Search function..
        this.managerList = this.filterSearch();
    }
    addManager(event:any){
        //this.managerList = this.filterSearch();
        console.log(event.target.value)
    }
}