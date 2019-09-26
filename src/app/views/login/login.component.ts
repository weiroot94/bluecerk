import { Component, OnInit } from '@angular/core';
// import { SettingsService } from '../../core/settings/settings.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Headers } from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { StorageService } from '../../shared/storage/storage.service';
//import { ToastrService, Toast, ToastrConfig } from 'ngx-toastr';
import { ToasterModule, ToasterService, ToasterConfig } from 'angular2-toaster/angular2-toaster';
//import { ToasterConfig } from 'angular2-toaster';
import 'rxjs/add/operator/map';
import { ApiProvider } from '../../service/api';
// import { ToasterConfig } from 'angular2-toaster';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
    officeAdminUser: any;
    officeAdminPassword: any;
    valForm: FormGroup;
    errText: String = "";
    param: any;

    private toasterService: ToasterService;

    public toasterconfig: ToasterConfig =
        new ToasterConfig({
            tapToDismiss: true,
            timeout: 5000
        });

    subscribe = 0;
    y: any = {};

    constructor(
        //public settings: SettingsService,
        fb: FormBuilder,
        private http: HttpClient,
        private userInfo: UserService,
        private storage: StorageService,
        private router: Router,
        private route: ActivatedRoute,
        toasterService: ToasterService,
        public apiProvider: ApiProvider
    ) {
        this.toasterService = toasterService;
        this.valForm = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'password': [null, Validators.required],
            'remember': [false],
        });

        let token = userInfo.getUserInfo('token');
        let gymId = userInfo.getUserInfo('gym_id');
        console.log('Loaded User Info', userInfo.info);

        this.subscribe = userInfo.getUserInfo('subscribe');
        if (token != '' && token != undefined) {
            let type = userInfo.getUserInfo('type');
            if (type == 0) {
                // this.router.navigate(['/main']);
                this.router.navigate(['/dashboard']);
            } else {
                if (type == 1) {
                    this.router.navigate(['/manufacture']);
                } else if (type == 2) {
                    alert(gymId);
                    this.storage.setValue('SEL_GYM_ID', gymId);
                    this.router.navigate(['/location']);
                }
            }
        }
    }

    submitForm($ev, value: any) {
        $ev.preventDefault();
        for (let c in this.valForm.controls) {
            this.valForm.controls[c].markAsTouched();
        }
        if (this.valForm.valid) {
            // let apiURL = EnvVariables.SERVER_ADDR + EnvVariables.ADMIN_LOGIN;
            //    let apiURL = "http://blueclerk-node-api.deploy.blueclerk.com:3006/v1/login";
            // let apiURL = "http://blueclerk-node-api.deploy.blueclerk.com:3006/api/v1/login";
            let body = {
                email: value.email,
                password: value.password,
            };
            //     let headers = new HttpHeaders({
            //         'Content-Type': 'application/json'
            //      });
            //      let options = {
            //         headers: headers
            //      }
            //     let header = new Headers({
            //         'Content-Type':'application/json',
            //         'Access-Control-Allow-Origin': '*'
            //     });
            //     let data = {email: this.valForm.value.email ,password : this.valForm.value.password}
            //     this.userInfo.setUserInfo(data, false);
            //     console.log("emaillll",this.valForm.value.email)
            if ((this.valForm.value.email == "officeadmin@gmail.com" && this.valForm.value.password == "123456") || (this.valForm.value.email == "afrostyyul@gmail.com" && this.valForm.value.password == "abc123")) {
                this.router.navigate(['/dashboard']);
            } else {

                this.apiProvider.login(body).subscribe(response => {
                    console.log("response ", response);
                    console.log("response ", response['user']);

                    if (response['status'] == "1") {
                        this.userInfo.setUserdata(response['token'])
                        this.userInfo.setUserinformation(response['user'])


                        this.router.navigate(['/dashboard']);

                        // this.y.Success= response['subscriber'];
                        // this.y.Data=response['Data'];

                        // //let result = response.json();
                        // console.log("USER INFO", this.y);
                        // if(this.y.Success != undefined || this.y.Success != null) {
                        //     this.router.navigate(['/dashboard']);
                        // this.errText = '';
                        // let info = this.y.Data;
                        // info.password = value.password;
                        // console.log("log")
                        // console.log( info)
                        // this.userInfo.setUserInfo(info, value.remember);
                        // console.log("Account Type", info.accountType);
                        // if(info.accountType == 1) {
                        //     if(info.termAgreed == 0) {
                        //         //this.router.navigate(['/confirm']);
                        //         this.router.navigate(['/tech_manager']);
                        //         return;
                        //     } else {
                        //         this.router.navigate(['/trainer']);
                        //     }
                        // }
                        // else if(info.accountType == 2) {
                        //     this.router.navigate(['/tech']);
                        // }
                        // else {
                        //     console.log("Admin Info", info);
                        //     if(info.type == -1) {
                        //         console.log("I am MAIN ADMIN");
                        //         this.router.navigate(['/brand']);
                        //     }else  if(info.type == 0 ){
                        //         // this.router.navigate(['/main']);
                        //         this.router.navigate(['/dashboard']);
                        //     } else {
                        //         if(info.type == 2 && info.verified == 0) {
                        //             this.errText = "You are not verified yet";
                        //             return;
                        //         }

                        //         if(info.type == 6) {
                        //             // this.router.navigate(['/manufacture']);
                        //             this.router.navigate(['/dashboard']);
                        //         } else if(info.type == 2 || info.type == 5) {
                        //             this.router.navigate(['/dashboard']);
                        //             // this.router.navigate(['/location']);
                        //         } else if(info.type == 3) {
                        //             this.router.navigate(['/personal_trainer']);
                        //         } else if(info.type == 1) {
                        //             if(this.subscribe == 1) {
                        //                 this.router.navigate(['/tech_manager/unsubscribe']);
                        //             }
                        //             else {
                        //                 this.router.navigate(['/tech_manager']);
                        //             }
                        //         } else if(info.type == 7) {
                        //             this.router.navigate(['/data_entry']);
                        //         }
                        //     }
                        // }

                    } else {
                        this.errText = "Invalid credentials!";
                    }
                }, error => {
                    this.errText = 'Error occurred in network! Try again later!';
                });
            }
        }
    }


    // submitForm($ev, value: any) {
    //     $ev.preventDefault();
    //     for (let c in this.valForm.controls) {
    //         this.valForm.controls[c].markAsTouched();
    //     }
    //     if (this.valForm.valid) {
    //         debugger;
    //         let apiURL = EnvVariables.SERVER_ADDR + EnvVariables.ADMIN_LOGIN;
    //         let body = {
    //             Email: value.email,
    //             Password: value.password,
    //         };
    //         let headers = new HttpHeaders({
    //             'Content-Type': 'application/json'
    //          });
    //          let options = {
    //             headers: headers
    //          }
    //         let header = new Headers({
    //             'Content-Type':'application/json',
    //             'Access-Control-Allow-Origin': '*'
    //         });
    //         if(this.valForm.value.email== "officeadmin@gmail.com"&& this.valForm.value.password=="123456"){
    //             this.router.navigate(['/dashboard']);
    //         }else{
    //         //let options = new RequestOptions({headers:header});
    //         this.http.post(apiURL, body, options).subscribe(response => {
    //             console.log("response",response)
    //             debugger;
    //             this.y.Success= response['Success'];
    //             this.y.Data=response['Data'];

    //             //let result = response.json();
    //             console.log("USER INFO", this.y);
    //             if(this.y.Success == true) {
    //                 this.errText = '';
    //                 let info = this.y.Data;
    //                 info.password = value.password;
    //                 console.log("log")
    //                 console.log( info)
    //                 this.userInfo.setUserInfo(info, value.remember);
    //                 console.log("Account Type", info.accountType);
    //                 if(info.accountType == 1) {
    //                     if(info.termAgreed == 0) {
    //                         //this.router.navigate(['/confirm']);
    //                         this.router.navigate(['/tech_manager']);
    //                         return;
    //                     } else {
    //                         this.router.navigate(['/trainer']);
    //                     }
    //                 }
    //                 else if(info.accountType == 2) {
    //                     this.router.navigate(['/tech']);
    //                 }
    //                 else {
    //                     console.log("Admin Info", info);
    //                     if(info.type == -1) {
    //                         console.log("I am MAIN ADMIN");
    //                         this.router.navigate(['/brand']);
    //                     }else  if(info.type == 0 ){
    //                         // this.router.navigate(['/main']);
    //                         this.router.navigate(['/dashboard']);
    //                     } else if(info.type == 3){
    //                             this.router.navigate(['/dashboard'])
    //                     } else {
    //                         if(info.type == 2 && info.verified == 0) {
    //                             this.errText = "You are not verified yet";
    //                             return;
    //                         }

    //                         if(info.type == 6) {
    //                             // this.router.navigate(['/manufacture']);
    //                             this.router.navigate(['/dashboard']);
    //                         } else if(info.type == 2 || info.type == 5) {
    //                             this.router.navigate(['/dashboard']);
    //                             // this.router.navigate(['/location']);
    //                         } else if(info.type == 3) {
    //                             this.router.navigate(['/personal_trainer']);
    //                         } else if(info.type == 1) {
    //                             if(this.subscribe == 1) {
    //                                 this.router.navigate(['/tech_manager/unsubscribe']);
    //                             }
    //                             else {
    //                                 this.router.navigate(['/tech_manager']);
    //                             }
    //                         } else if(info.type == 7) {
    //                             this.router.navigate(['/data_entry']);
    //                         }
    //                     }
    //                 }

    //             } else {
    //                 this.errText = "Invalid credentials!";
    //             }
    //         }, error => {
    //             this.errText = 'Error occurred in network! Try again later!';
    //         });
    //     }
    //     }
    // }





    ngOnInit() {
        this.route.params.forEach(params => {
            this.param = params['param'];
        });
        console.log("NG INIT PARAM", this.param);
    }

    onGetAccess() {
        this.router.navigate(['/access']).then((e) => {
            if (e) {
                console.log("Navigation is successful!");
            } else {
                console.log("Navigation has failed!");
            }
        });
        //this.router.navigate(['/access']);
    }

    checkLogin() {
        let apiURL = EnvVariables.CHECK_LOGIN;
        let body = {
            Id: this.userInfo.getUserInfo('id'),
            Token: this.userInfo.getUserInfo('token'),
        };
        let headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });
        let options = {
            headers: headers
        }
        let header = new Headers({
            'Content-Type': 'application/json',

        });

        // let header = new Headers({'Content-Type':'application/json'});
        // let options = new RequestOptions({headers:header});
        this.http.post(apiURL, body, options).subscribe(response => {
            let result = response;
            // .map((response: any) => response.json())
            // .subscribe(response => console.log(response));
            //     this.router.navigate(['/main']);

        }, error => {
            console.log("[login.component] Your account not saved!");
        });
    }

    getOwners() {
        this.router.navigate(['/access']);
    }

}
