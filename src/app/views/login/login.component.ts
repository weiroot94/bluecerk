import { Component, OnInit } from '@angular/core';
// import { SettingsService } from '../../core/settings/settings.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
import { HttpClient,HttpHeaders} from '@angular/common/http';
import {Headers} from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { StorageService } from '../../shared/storage/storage.service';
//import { ToastrService, Toast, ToastrConfig } from 'ngx-toastr';
import { ToasterModule, ToasterService, ToasterConfig } from 'angular2-toaster/angular2-toaster';
//import { ToasterConfig } from 'angular2-toaster';
import 'rxjs/add/operator/map';

// import { ToasterConfig } from 'angular2-toaster';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
    param = '';
    valForm: FormGroup;
    errText: String = "";
    public toasterconfig: ToasterConfig =
    new ToasterConfig({
      tapToDismiss: true,
      timeout: 5000
    });

    subscribe = 0;
    y:any={};

    constructor(
        //public settings: SettingsService,
        fb: FormBuilder,
        private http: HttpClient,
        private userInfo: UserService,
        private storage: StorageService,
        private router: Router,
        private route: ActivatedRoute,
        private mdToast: ToasterService,
    ) {
        this.valForm = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'password': [null, Validators.required],
            'remember': [false],
        });

        let token = userInfo.getUserInfo('token');
        let gymId = userInfo.getUserInfo('gym_id');
        console.log('Loaded User Info', userInfo.info);

        this.subscribe = userInfo.getUserInfo('subscribe');
        if(token != '' && token != undefined) {
            let type = userInfo.getUserInfo('type');
            if(type == 0) {
                this.router.navigate(['/main']);
            } else {
                if(type == 1) {
                    this.router.navigate(['/manufacture']);
                } else if(type == 2) {
                    alert(gymId);
                    this.storage.setValue('SEL_GYM_ID', gymId);
                    this.router.navigate(['/gym']);
                }
            }
        }
    }

    submitForm($ev, value: any) {
        debugger;
        $ev.preventDefault();
        for (let c in this.valForm.controls) {
            this.valForm.controls[c].markAsTouched();
        }
        if (this.valForm.valid) {
            let apiURL = EnvVariables.SERVER_ADDR + EnvVariables.ADMIN_LOGIN;
            let body = {
                Email: value.email,
                Password: value.password,
            };
            let headers = new HttpHeaders({
                'Content-Type': 'application/json'
             });
             let options = {
                headers: headers
             }
            let header = new Headers({
                'Content-Type':'application/json',
                'Access-Control-Allow-Origin': '*'
            });
            //let options = new RequestOptions({headers:header});
            this.http.post(apiURL, body, options).subscribe(response => {
                this.y.Success= response['Success'];
                this.y.Data=response['Data'];
                //let result = response.json();
                console.log("USER INFO", this.y);
                if(this.y.Success == true) {
                    this.errText = '';
                    let info = this.y.Data;
                    info.password = value.password;
                    this.userInfo.setUserInfo(info, value.remember);
                    console.log("Account Type", info.accountType);
                    if(info.accountType == 1) {
                        if(info.termAgreed == 0) {
                            this.router.navigate(['/dashboard']);
                            return;
                        } else {
                            this.router.navigate(['/dashboard']);
                        }
                    }
                    else if(info.accountType == 2) {
                        this.router.navigate(['/dashboard']);
                    }
                    else {
                        console.log("Admin Info", info);
                        if(info.type == 0) {
                            this.router.navigate(['/dashboard']);
                        } else {
                            if(info.type == 2 && info.verified == 0) {
                                this.errText = "You are not verified yet";
                                return;
                            }

                            if(info.type == 1) {
                                this.router.navigate(['/dashboard']);
                            } else if(info.type == 2 || info.type == 5) {
                                this.router.navigate(['/dashboard']);
                            } else if(info.type == 3) {
                                this.router.navigate(['/dashboard']);
                            } else if(info.type == 6) {
                                if(this.subscribe == 1) {
                                    this.router.navigate(['/dashboard']);
                                }
                                else {
                                    this.router.navigate(['/dashboard']);
                                }
                            } else if(info.type == 7) {
                                this.router.navigate(['/dashboard']);
                            }
                        }
                    }
                    
                } else {
                    this.errText = "Invalid credentials!";
                }
            }, error => {
                this.errText = 'Error occurred in network! Try again later!';
            });
        }
    }

    ngOnInit() {
        this.route.params.forEach(params => {
            this.param = params['param'];
        });
        console.log("NG INIT PARAM", this.param);
    }

    onGetAccess() {
        debugger;
        this.router.navigate(['/access']).then( (e) => {
            if (e) {
              console.log("Navigation is successful!");
            } else {
              console.log("Navigation has failed!");
            }
          });
        //this.router.navigate(['/access']);
    }

    checkLogin() {
        debugger;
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
            'Content-Type':'application/json',
            
        });

       // let header = new Headers({'Content-Type':'application/json'});
       // let options = new RequestOptions({headers:header});
        this.http.post(apiURL, body, options).subscribe(response => {
            debugger;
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

    // public toast(text, type) {
    //     var toast: Toast = {
    //         type: type,
    //         title: text,
    //         showCloseButton: true
    //     };
        
    //     this.mdToast.pop(toast);
    // }
}
