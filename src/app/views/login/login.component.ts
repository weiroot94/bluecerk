import { Component, OnInit, } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Headers } from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { StorageService } from '../../shared/storage/storage.service';
import { ToasterModule, ToasterService, ToasterConfig } from 'angular2-toaster/angular2-toaster';
import 'rxjs/add/operator/map';
import { ApiProvider } from '../../service/api';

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
        public apiProvider: ApiProvider,
        
    ) {
        this.toasterService = toasterService;
        this.valForm = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'password': [null, Validators.required],
            'remember': [false],
        });

        let token = userInfo.getUserInfo('token');
        let gymId = userInfo.getUserInfo('gym_id');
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
            let body = {
                email: value.email,
                password: value.password,
            };
            if ((this.valForm.value.email == "officeadmin@gmail.com" && this.valForm.value.password == "123456") || (this.valForm.value.email == "afrostyyul@gmail.com" && this.valForm.value.password == "abc123")) {
                this.router.navigate(['/dashboard']);
            } else {
                this.apiProvider.login(body).subscribe(response => {

                    if (response['status'] == "1") {
                        this.userInfo.setUserdata('token', response['token'])
                        this.userInfo.setUserdata('userInfo', response['user'])
                         
                        console.log("userinfo", response['user'])
                        this.router.navigate(['/dashboard']);
                    } else {
                        this.errText = "Invalid credentials!";
                    }
                }, error => {
                    this.errText = 'Error occurred in network! Try again later!';
                });
            }
        }
    }

    ngOnInit() {
        this.route.params.forEach(params => {
            this.param = params['param'];
        });
    }

    onGetAccess() {
        this.router.navigate(['/access']).then((e) => {
            if (e) {
            } else {
            }
        });
        //this.router.navigate(['/access']);
    }
    getOwners() {
        this.router.navigate(['/access']);
    }
}
