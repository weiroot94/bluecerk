import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { HttpClient,HttpHeaders} from '@angular/common/http';
import {Headers} from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
// import { ToastrService, Toast, ToastrConfig } from 'ngx-toastr';
import { ToasterModule, ToasterService, ToasterConfig } from 'angular2-toaster/angular2-toaster';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
// import { ModalComponent } from 'ng2-bs3-modal';
//import { MatButtonModule, MatCardModule,  MatFormFieldModule,MatDialogRef } from '@angular/material';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
import { MatDialog } from '@angular/material';
//import{ ConfirmationDialogComponent} from '../../components/shared/confirmation-dialog/confirmation-dialog.component';
import { ModalDirective } from 'ngx-bootstrap/modal';
import * as AWS from 'aws-sdk/global';
import * as S3 from 'aws-sdk/clients/s3';
//import { ToastrService } from 'ngx-toastr';
// import { ToasterConfig } from 'angular2-toaster';

const swal = require('sweetalert');
@Component({
    selector: 'access',
    templateUrl: './access.component.html',
    styleUrls: ['./access.component.scss']
})
export class AccessComponent {

   
    // public largeModal;
    // public smallModal;
    // public primaryModal;
    // public successModal;
    // public warningModal;
    // public dangerModal;
    // public infoModal;

    // @ViewChild('equipmentDlg') equipmentDlg: MatDialogRef;
    // @ViewChild('confirmDlg') confirmDlg: MatDialogRef;
    // @ViewChild('termDlg') termDlg: MatDialogRef;
    @ViewChild('fileInput') fileInput: ElementRef;
    @ViewChild('fileInput1') fileInput1: ElementRef;
    @ViewChild('productImg') productImg: ElementRef;
    @ViewChild('productImg1') productImg1: ElementRef;
    // @ViewChild('paymentDlg') paymentDlg: ModalComponent;
    @ViewChild('myModal') public myModal:ModalDirective;
    searchOpt: any = {
        type: 'All',
        name: '',
        address: '',
    };

    u:any={};
    valForm1: FormGroup;
    curMembership = 0;
    showLoadingSpinner = false;
    stripeObj: any;
    card: any;
    firstName = "";
    lastName = "";
    email = "";
    password = "";
    addressForPayment = "";
    cityForPayment = "";
    stateForPayment = "";
    zipForPayment = "";
    nameOnCard = "";
    verifyType;
    customerId = "";
    paymentType = -1;
    userType = "";
    paidAccount = 0;
    termAgreed = 0;
    agreeBtTitle = "Agree with terms of use and privacy";

    countries = [{'id':1, 'name':'HVAC'}, 
    {'id':2, 'name': 'Commercial Services'}, 
    {'id':3, 'name': 'Roofing'},
    {'id':4, 'name': 'Construction'},
    {'id':5, 'name': 'Restaurants'}];

    public toasterconfig: ToasterConfig =
    new ToasterConfig({
      positionClass: 'toast-top-center',
        showCloseButton: true, 
        tapToDismiss: false, 
        timeout: 5000
    });

    private toasterService: ToasterService;
    constructor(
        public colors: ColorsService,
        public http: HttpClient,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        private Toster: ToasterService,
        fb: FormBuilder,
        public dialog: MatDialog,
      
    ) {
        this.valForm1 = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'password': [null, Validators.required],
            'firstName': [null, Validators.required],
            'lastName': [null, Validators.required],
            'verified method': [],
            'phoneNumber': [],
            'industry':[null, Validators.required],
        });
    }

    onAgreeTerm() {
        if(this.termAgreed == 0) {
            //this.termDlg.close();
            // this.dialog.open(ConfirmationDialogComponent, {
            //     width: '350px',
            //     data: "Do you confirm the deletion of this data?"
            //   });;
        }
    }

    AgreecheckboxChange(values:any){
        if(values.currentTarget.checked){
            this.termAgreed = 1;
        }
        else
        {
            this.termAgreed = 0;
        }
    }

    onAgree() {
        this.termAgreed = 1;
        this.agreeBtTitle = "You agreed with terms of use and privacy"
       // this.dialog.c.close();
    }

    onCancelAgree() {
        //this.termDlg.close();
    }

    checkValidation()
    {
        debugger;
        //this.toasterService.pop('success', 'Success Toaster', 'This is toaster description');
        this.Toster.pop("Please select user type!", "failed");
        for (let controller in this.valForm1.controls) {
            this.valForm1.get(controller).markAsTouched();
          }

          if(this.valForm1.invalid) {
              return false;
          }
         else
        {
            this.onSignUpNow();
        }
    }

    onSignUpNow() {
        debugger;
     
        if(this.paymentType == -1) {
            //  this.toast.success("I'm a toast!", "Success!");
            this.Toster.pop("Please select user type!", "failed");
        
        }

        if(this.email == "" || this.firstName == "" || this.lastName == "" || this.password == "") {
            this.Toster.pop("Please input your information", "failed");
           
        }

        if(!this.termAgreed) {
            this.Toster.pop("Please agree with terms of use and privacy", "failed");
          
        }

        var stripe = window['Stripe']('pk_live_MPLi1v7ycIIsC32QQukmtj9T');
        this.stripeObj = stripe;
        var elements = stripe.elements();

        var card = elements.create('card', {
            iconStyle: 'solid',
            style: {
                base: {
                iconColor: '#8898AA',
                color: 'black',
                lineHeight: '36px',
                fontWeight: 300,
                fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
                fontSize: '19px',

                '::placeholder': {
                    color: '#8898AA',
                },
                },
                invalid: {
                iconColor: '#e85746',
                color: '#e85746',
                }
            },
            classes: {
                focus: 'is-focused',
                empty: 'is-empty',
            },
        });
        this.card = card;
        card.mount('#card-element');

        var inputs = document.querySelectorAll('input.field');
        Array.prototype.forEach.call(inputs, function(input) {
            input.addEventListener('focus', function() {
                input.classList.add('is-focused');
            });
            input.addEventListener('blur', function() {
                input.classList.remove('is-focused');
            });
            input.addEventListener('keyup', function() {
                if (input.value.length === 0) {
                input.classList.add('is-empty');
                } else {
                input.classList.remove('is-empty');
                }
            });
        });

        function setOutcome(result) {
            console.log("result", result);
            var successElement = document.querySelector('.success');
            var errorElement = document.querySelector('.error');
            successElement.classList.remove('visible');
            errorElement.classList.remove('visible');

            if (result.token) {
                // Use the token to create a charge or a customer
                // https://stripe.com/docs/charges
                successElement.querySelector('.token').textContent = result.token.id;
                successElement.classList.add('visible');
            } else if (result.error) {
                errorElement.textContent = result.error.message;
                errorElement.classList.add('visible');
            }
        }
        

        card.addEventListener('change', function(event) {
            setOutcome(event);
        });

        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            var form = document.querySelector('form');
            var extraDetails = {
                name: form.querySelector('input[name=cardholder-name]').innerHTML,
            };
            stripe.createToken(card, extraDetails).then(setOutcome);
        });

        this.myModal.show();
        
        //this.paymentDlg.open();
   
}
    onFreeTrial() {
        debugger;
        if(this.paymentType == -1) {
            this.Toster.pop("Please select user type!", "failed");
            
        }
        
        if(this.email == "" || this.firstName == "" || this.lastName == "" || this.password == "") {
            this.Toster.pop("Please input your information", "failed");
         
        }

        if(!this.termAgreed) {
            this.Toster.pop("Please agree with terms of use and privacy", "failed");
           
        }

        switch(this.paymentType) {
            case 4:
                this.userType = "HVAC";
                break;
            case 0:
                this.userType = "Commercial Services";
                break;
            case 1:
                this.userType = "Roofing";
                break;
            case 2:
                this.userType = "Construction";
                break;
            case 3:
                this.userType = "Restaurants";
                break;
        }
        
        this.paidAccount = 0;
        this.registerAccount();
    }

    onPay() {
        if(this.addressForPayment == "" ||this.cityForPayment == "" || this.stateForPayment == "" || this.zipForPayment == "" || this.nameOnCard == "") {
            this.Toster.pop("Please input your information", "failed");
        
        }

        var promise = this.stripeObj;
        promise.then((result) => {
            console.log("Test card result", result);

            if(result.error) {
                this.Toster.pop(result.error.message, "failed");
              
            }
            console.log("CARD RESULT", result.token);
            let params = {
                Email: this.email,
                CardToken: result.token.id,
                Street: this.addressForPayment,
                City: this.cityForPayment,
                State: this.stateForPayment,
                ZipCode: this.zipForPayment,
                NameOnCard: this.nameOnCard
            };
            console.log("Create Card PARAM", params);
            //this.paymentDlg.close();
            this.showLoadingSpinner = true;

            let url = EnvVariables.PAYMENT_SERVER_ADDR + EnvVariables.STRIPE_CUSTOMER;
            this.http.post(url, params).subscribe(response => {
                let g = response;
              //  let result = response.json();
            //     if(result.code == 201) {
            //         this.userInfo.setStripeAccountId(result.customerID);
            //         this.customerId = result.customerID;
            //         this.paidAccount = 1;
            //         this.registerAccount();
            //         console.log("User Info", this.userInfo);
            //         this.mdToast.success("Your membership is purchased successfully", "success");
            //     } else {
            //         if(result.code == 199 || result.code == 200) {
            //             this.mdToast.success(result.codeText, "failed");
            //             this.showLoadingSpinner = false;
            //             return;
            //         }
            //     }
            //     console.log("STRIPE CUSTOMER RESULT", result);
            //     this.showLoadingSpinner = false;
            // }, error => {
            //     this.mdToast.success("Error on http request!", "failed");
            //     this.showLoadingSpinner = false;
           });
        });
    }


    registerAccount() {
        let params = {
            Email: this.email,
            Password: this.password,
            FirstName: this.firstName,
            LastName: this.lastName,
            GymId: 0, 
            VerifyType: this.verifyType,
            PhoneNumber: "",
            DocumentUrl: "",
            AccountId: this.customerId,
            Address: this.addressForPayment,
            NameOnCard: this.nameOnCard, 
            UserType: this.userType,

        }
        console.log("payment params:", params);

        this.showLoadingSpinner = true;
        let url = EnvVariables.SERVER_ADDR + EnvVariables.REGISTER_GYM_OWNER;
        this.http.post(url, params).subscribe(response => {
            debugger;
            //let u = response;
            this.u.success= response['Success'];
            this.u.code= response['code'];
            //let result = response.json();
            //console.log("register result:", result);
            if(this.u == true) {
                this.sweetalertDemo3();
                this.clearValues();
                this.router.navigate(['/login']);
            } else {
                console.log(this.u.code);
                if(this.u.Code == 401) {
                    this.Toster.pop("This account is already registered", "failed");
                    }
                this.Toster.pop("Failed on registering with document!", "failed");
            }
            this.showLoadingSpinner = false;
        }, error => {
            this.Toster.pop("Error on http request!", "failed");
            this.showLoadingSpinner = false;
        });
    }

    sweetalertDemo3() {
        console.log("sweatalert");
        swal('Your account is registered successfully!', 'We will verify your account and email you after it is verified. You can login once your account is verified. Thank you!', 'success');
    }

    onCancelPaymentDialog() {
       // this.paymentDlg.close();
    }

    goToLogin() {
        this.router.navigate(['/login']);
    }

    clearValues() {
        this.firstName = "";
        this.lastName = "";
        this.email = "";
        this.password = "";
        this.userType = "";
    }

    onSelectTd(id) {
        this.paymentType = id;
    }

    goToChat() {
        window.open("https://spark.adobe.com/page/s8YG8su4HdaYr/", "_blank");
    }

    getHelp() {
        window.open("http://dasolgroup.freshdesk.com/", "_blank");
    }

    // public toast: Toast = {
    //     type: 'success',
    //     title: 'close button',
    //     showCloseButton: true
    // };
    

    // public toast(text, type) {
    //     var toast: ToastrService = {
    //         Type: type,
    //         title: text,
    //         showCloseButton: true
    //     };
        
    //     this.to.pop(toast);
    // }
}
