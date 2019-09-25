import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Http } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { Location } from '@angular/common';
import { ApiProvider } from '../../service/api';

@Component({
    selector: 'app-type',
    templateUrl: './type.component.html',
    styleUrls: ['./type.component.scss']
})
export class TypeComponent {

    @ViewChild('typeDlg') typeDlg: ModalComponent;
    @ViewChild('confirmDlg') confirmDlg: ModalComponent;

    actionType = 0;
    info: any = {};
    name: any = '';
    userType: any = '';
    searchOpt: any = {
        type: '',
    };
    isAdmin=0;
    public allTypeList: Array<any> = [];
    public typeList: Array<any> = [];
    public config : ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });

    //new api 
    title:any='';
    industryData:any;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        private location: Location,
        public apiProvider:ApiProvider
    ) {
        this.isAdmin = this.userInfo.getUserInfo('type');
        console.log("isAdmin",this.isAdmin);
        console.log(this.userInfo.getUserInfo('mainadmin_id'))

        this.userType = 'HVAC';
        this.refreshType();
        this.  getIndustry();
    }
    getIndustry(){
  
        this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));

        let params = {
        title :this.title,
        //Token: this.userInfo.getUserInfo('token'),
     }
        this.apiProvider.getEquipmentTypes(params).subscribe(response =>{
        console.log("responseindustries", response);
        this.industryData=response['types'];
        console.log("industry data",this.industryData)
       
    })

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
                this.typeList = this.filterSearch();
            } else {
                this.toast("Failed on loading types!", "failed");
            }
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    filterSearch() {
        let list = [];
        this.allTypeList.map(item => {

            if(this.searchOpt.type.length > 0 && item.name.toLowerCase().indexOf(this.searchOpt.type.toLowerCase()) == -1) {
                return;
            }

            list.push(item);
        });

        return list;
    }

    addTypeToServer() {

         console.log(JSON.parse(this.userInfo.getUserData('token')));

         this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));

           let params = {
           title :this.title,
           //Token: this.userInfo.getUserInfo('token'),
        }
              /// new api
              this.apiProvider.createEquipmentType(params).subscribe(response=>{
                console.log("response",response)
                if(response['status'] == "1"){
                    this.toast("Success on add type!", "success");
                }
                this.getIndustry();
                   
            }) 



        // let params = {
        //     UserId: this.userInfo.getUserInfo('id'),
        //     Token: this.userInfo.getUserInfo('token'),
        //     Name: this.name,
        //     UserType: this.userType,
        // }


        // let url;
        // if(this.actionType == 0) {
        //     url = EnvVariables.SERVER_ADDR + EnvVariables.ADD_TYPE;
        // } else {
        //     url = EnvVariables.SERVER_ADDR + EnvVariables.UPDATE_TYPE;
        //     params['TypeId'] = this.info.id;
        // }
        // console.log("PARAMS", params);

        // this.http.post(url, params).subscribe(response => {
        //     let result = response.json();
        //     if(result.Success == true) {
        //         if(this.actionType == 0) {
        //             this.toast("Success on add type!", "success");
        //         } else {
        //             this.toast("Success on update type!", "success");
        //         }
        //         this.refreshType();
        //     } else {
        //         if(this.actionType == 0) {
        //             this.toast("Failed on add type!", "danger");
        //         } else {
        //             this.toast("Failed on update type!", "danger");
        //         }
        //     }
        //     console.log(result);
        // }, error => {
        //     this.toast("Error on http request!", "failed");
        // });
    }

    onChangeSearchValue(type, value) {
        if(value) {
            this.searchOpt[type] = value;
        }

        console.log("SEARCH OPT", this.searchOpt);

        // Do Search function..
        this.typeList = this.filterSearch();
    }

    onChangeValue(value) {
        this.userType = value;
    }

    onCreateType() {
      
        
        // this.actionType = 0;
        // this.info = {
        //     name: '',
        // };
        // this.name = '';
        // this.userType = 'HVAC';
        this.typeDlg.open();
    }

    onEditType(item) {
        this.actionType = 1;
        this.info = item;
        this.name = item.name;
        this.userType = item.userType;
        this.typeDlg.open();
    }

    onConfirmType() {
        this.addTypeToServer();
        this.typeDlg.close();
    }

    onCancelType() {
        this.typeDlg.close();
    }


    onDeleteType(item) {
        this.info = item;
        this.confirmDlg.open();
    }

    onConfirmDelete() {
        this.confirmDlg.close();

        let params = {
            UserId: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
            TypeId: this.info.id,
        };

        let url;
        url = EnvVariables.SERVER_ADDR + EnvVariables.DELETE_TYPE;

        this.http.post(url, params).subscribe(response => {
            let result = response.json();
            if(result.Success == true) {
               
                this.toast("Success on delete brand!", "success");
                this.refreshType();
            } else {
               
                 this.toast("Failed on add delete brand!", "danger");
            }
            console.log(result);
        }, error => {
            this.toast("Error on http request!", "failed");
        });
    }

    onCancelDelete() {
        this.confirmDlg.close();        
    }

    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        };
        
        this.mdToast.pop(toast);
    }
}
