import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild, ElementRef, ViewEncapsulation } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Headers } from '@angular/http';
import { ActivatedRoute, UrlTree, UrlSegmentGroup, UrlSegment, PRIMARY_OUTLET } from '@angular/router';
// import { ToastrService, Toast, ToastrConfig } from 'ngx-toastr';
import { ToasterModule, ToasterService, ToasterConfig } from 'angular2-toaster/angular2-toaster';
import { ColorsService } from '../../shared/colors/colors.service';
import { UserService } from '../../shared/users/user.service';
import { EnvVariables } from '../../service/env-variables';
import { Router } from '@angular/router';
import { StorageService } from '../../shared/storage/storage.service';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
import { MatDialog } from '@angular/material';
import { ModalDirective } from 'ngx-bootstrap/modal';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import 'sweetalert2/src/sweetalert2.scss';
import { ApiProvider } from '../../service/api';

@Component({
    selector: 'access',
    templateUrl: './access.component.html',
    styleUrls: ['./access.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class AccessComponent {

    private toasterService: ToasterService;
    public toasterconfig: ToasterConfig =
        new ToasterConfig({
            tapToDismiss: true,
            timeout: 5000
        });

    @ViewChild('fileInput') fileInput: ElementRef;
    @ViewChild('fileInput1') fileInput1: ElementRef;
    @ViewChild('productImg') productImg: ElementRef;
    @ViewChild('productImg1') productImg1: ElementRef;
    @ViewChild('myModal') public myModal: ModalDirective;
    @ViewChild('termDlg') termDlg: ModalDirective;
    searchOpt: any = {
        type: 'All',
        name: '',
        address: '',
    };
    u: any = {};
    valForm1: FormGroup;
    curMembership = 0;
    showLoadingSpinner = false;
    stripeObj: any;
    card: any;
    firstName = "";
    lastName = "";
    companyName = "";
    // industry = -1;
    industry = 1;
    email = "";
    password = "";
    phoneNumber = "";
    addressForPayment = "";
    cityForPayment = "";
    stateForPayment = "";
    zipForPayment = "";
    nameOnCard = "";
    verifyType = "";
    customerId = "";
    paymentType = -1;
    userType = "";
    paidAccount = 0;
    termAgreed = 0;
    agreeBtTitle = "Agree with terms of use and privacy";
    phoneMask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/];

    countries = [{ 'id': 1, 'name': 'HVAC' },
    { 'id': 2, 'name': 'Commercial Services' },
    { 'id': 3, 'name': 'Roofing' },
    { 'id': 4, 'name': 'Construction' },
    { 'id': 5, 'name': 'Restaurants' }];

    from = "";
    street = "";
    city = "";
    state = "";
    zipCode = "";
    industryData:any;
    industryId:"";
    constructor(
        public colors: ColorsService,
        public http: HttpClient,
        private route: ActivatedRoute,
        private router: Router,
        private userInfo: UserService,
        private storage: StorageService,
        // private Toster: ToasterService,
        fb: FormBuilder,
        public dialog: MatDialog,
        toasterService: ToasterService,
        public apiProvider:ApiProvider
    ) {
        this.toasterService = toasterService;
        this.valForm1 = fb.group({
            'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
            'password': [null, Validators.required],
            'firstName': [null, Validators.required],
            'lastName': [null, Validators.required],
            'verified method': [],
            'phoneNumber': [null, Validators.required],
            'industry': [null, Validators.required],
            'companyName': [null, Validators.required],
        });
        this.getIndustries();
    }

    getIndustries(){
        this.apiProvider.getIndustry().subscribe(response =>{
        console.log("response", response);
        this.industryData=response['industries'];
    })
    //subscribe(response=>{
        // let url = "http://blueclerk-node-api.deploy.blueclerk.com:3006/api/v1/getIndustries";
        // this.http.post(url, null).subscribe(response => {
            // console.log("response", response);
        //     
        // })
    }
    onAgreeTerm() {

        this.termDlg.show();
        if (this.termAgreed == 0) {
            //this.termDlg.close();
            // this.dialog.open(ConfirmationDialogComponent, {
            //     width: '350px',
            //     data: "Do you confirm the deletion of this data?"
            //   });;
        }
    }

    AgreecheckboxChange(values: any) {
        if (values.currentTarget.checked) {
            this.termAgreed = 1;
        }
        else {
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

    checkValidation() {
        for (let controller in this.valForm1.controls) {
            this.valForm1.get(controller).markAsTouched();
        }
        if (this.valForm1.invalid) {
            return false;
        }
        else {
            this.onSignUpNow();
        }
    }

    onSignUpNow() {
        this.paymentType = this.industry;
        if (this.paymentType == -1) {
            this.toasterService.pop('Failed', 'Please select user type!');
        }
        if (this.email == "" || this.firstName == "" || this.lastName == "" || this.password == "" || this.phoneNumber == "" || this.companyName == "") {
            this.toasterService.pop('Failed', 'Please input your missing information');
            return false;
        }
        if (!this.termAgreed) {
            this.toasterService.pop('Failed', 'Please agree with terms of use and privacy');
            return false;
        }
        var stripe = window['Stripe']('pk_live_MPLi1v7ycIIsC32QQukmtj9T');
        //var stripe = window['Stripe']('pk_test_c3llZfo2d1GqbMWwjAy24mBo00VCYUw9y7');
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
        Array.prototype.forEach.call(inputs, function (input) {
            input.addEventListener('focus', function () {
                input.classList.add('is-focused');
            });
            input.addEventListener('blur', function () {
                input.classList.remove('is-focused');
            });
            input.addEventListener('keyup', function () {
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
        card.addEventListener('change', function (event) {
            setOutcome(event);
        });
        document.querySelector('form').addEventListener('submit', function (e) {
            e.preventDefault();
            var form = document.querySelector('form');
            var extraDetails = {
                name: form.querySelector('input[name=cardholder-name]').innerHTML,
            };
            stripe.createToken(card, extraDetails).then(setOutcome);
        });
        this.myModal.show();
    }
    onFreeTrial() {
        this.from = "trial";
        this.paymentType = this.industry;
        if (this.paymentType == -1) {
            this.toasterService.pop('Failed', 'Please select user type!');
            return false;
        }
        if (this.email == "" || this.firstName == "" || this.lastName == "" || this.password == "" || this.phoneNumber == "" || this.companyName == "") {
            this.toasterService.pop('Failed', 'Please input your missing information');
            return false;
        }
        if (!this.termAgreed) {
            this.toasterService.pop('Failed', 'Please agree with terms of use and privacy');
            return false;
        }
        switch (this.paymentType) {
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
        for (let controller in this.valForm1.controls) {
            this.valForm1.get(controller).markAsTouched();
        }
        if (this.valForm1.invalid) {
            return false;
        }
        else {
            console.log(this.from + " success");
            this.registerAccount();
        }
    }

    onPay() {
        if (this.addressForPayment == "" || this.cityForPayment == "" || this.stateForPayment == "" || this.zipForPayment == "" || this.nameOnCard == "") {
            this.toasterService.pop('Failed', 'Please input your information');
            return false;
        }
        var promise = this.stripeObj.createToken(this.card);
        //this.stripeObj.then
        promise.then((result) => {
            console.log("Test card result", result);
            if (result.error) {
                this.toasterService.pop('Failed', result.error.message);
                return false;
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
            this.showLoadingSpinner = true;
            let url = EnvVariables.PAYMENT_SERVER_ADDR + EnvVariables.STRIPE_CUSTOMER;
            this.http.post(url, params).subscribe(response => {
                console.log(response)
                // let g = response;
                // this.u.success= response['Success'];
                this.u.code = response['code'];
                //let result = response.json();
                if (this.u.code == 201) {
                    this.userInfo.setStripeAccountId(result.customerID);
                    this.customerId = result.customerID;
                    this.paidAccount = 1;
                    this.registerAccount();
                    console.log("User Info", this.userInfo);
                    this.toasterService.pop('success', 'Success Toaster', 'Your membership is purchased successfully');
                    //this.toasterService.success("Your membership is purchased successfully", "success");
                } else {
                    if (this.u.code == 199 || result.code == 200) {
                        this.toasterService.pop('success', 'Success Toaster', result.codeText);
                        // this.mdToast.success(result.codeText, "failed");
                        this.showLoadingSpinner = false;
                        return;
                    }
                }
                console.log("STRIPE CUSTOMER RESULT", result);
                this.showLoadingSpinner = false;
            }, error => {
                this.toasterService.pop('failed', 'Error on http request!');
                // this.mdToast.success("Error on http request!", "failed");
                this.showLoadingSpinner = false;
            });
        });
    }

    registerAccount() {
        let params = {
            email: this.email,
            password: this.password,
            firstName: this.firstName,
            lastName: this.lastName,
            // GymId: 0, 
            // VerifyType: this.verifyType,
            industryId: this.industry,
            phone: this.phoneNumber,
            // DocumentUrl: "",
            // AccountId: this.customerId,
            // Address: this.addressForPayment,
            // NameOnCard: this.nameOnCard, 
            // UserType: this.userType,
            companyName: this.companyName,
            // Street: this.street,
            // City: this.city,
            // State: this.state,
            // ZipCode: this.zipCode,
            // PaidAccount:this.paidAccount,
        }
        console.log("payment params:", params);
        this.showLoadingSpinner = true;
        //let url = EnvVariables.SERVER_ADDR + EnvVariables.REGISTER_GYM_OWNER;
        // let url = "https://blueclerk-node-api.deploy.blueclerk.com:3006/v1/signup";
        // let url = "https://blueclerk-node-api.deploy.blueclerk.com/v1/signup";
        this.apiProvider.signUp(params).subscribe(response=>{
            console.log("response", response);
            if(response['status'] == "1"){
                this.toasterService.pop('Success', 'This account is registered');
            }
            if(response['status'] == "0"){
                this.toasterService.pop('Failed', 'This account is already registered');
            }
        }),error => {
                this.toasterService.pop('Failed', 'Error on http request!');
                this.showLoadingSpinner = false;
            }
                    
    }
            // this.u.Success= response['user'];
            // console.log("this.u",this.u.Success)
            // if(this.u.Success == "created!") {
            //     this.sweetalertDemo3();
            //     this.clearValues();
            //     if(this.from == "trial")
            //         this.router.navigate(['/login',this.from]);
            //     else
            //         this.router.navigate(['/login']);
            // } else {
            //     this.toasterService.pop('Failed', 'Error on http request!');
            // }
            // this.showLoadingSpinner = false;
                    // })
        // ,error => {
        //     console.log("error",error)
        //     this.u.code= error["error"]["error"]
        //     console.log("this.u.code",this.u.code)
        //     console.log("error",this.u.code.errors)//invalid
        //     if(this.u.code.errors == undefined)
        //     {
        //         this.toasterService.pop('Failed', 'This account is already registered');
        //     }else{
        //         for(let i in this.u.code.errors){
        //             console.log(i)
        //             console.log("password",this.u.code.errors[i]["message"])
        //             this.toasterService.pop('Failed', this.u.code.errors[i]["message"]);
        //         }
        //     }
        //     // this.toasterService.pop('Failed', 'Error on http request!');
        //     this.showLoadingSpinner = false;
        // });
    
    sweetalertDemo3() {
        console.log("sweatalert");
        Swal.fire({
            type: 'success',
            title: 'Account registered successfully. Please check your email.'
            //title: 'Your account is registered successfully!',
            //text: 'We will verify your account and email you after it is verified. You can login once your account is verified. Thank you!!',
            // footer: '<a href>Why do I have this issue?</a>'
        })
        //  swal('Your account is registered successfully!', 'We will verify your account and email you after it is verified. You can login once your account is verified. Thank you!', 'success');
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
        this.phoneNumber = "";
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
}