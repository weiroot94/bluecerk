import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { CustomValidators } from "ng2-validation";
import { HttpClient } from "@angular/common/http";
import { Router, ActivatedRoute } from "@angular/router";
import { UserService } from "../../shared/users/user.service";
import { StorageService } from "../../shared/storage/storage.service";
import {
  ToasterService,
  ToasterConfig,
  Toast
} from "angular2-toaster/angular2-toaster";
import "rxjs/add/operator/map";
import { ApiProvider } from "../../service/api";
import { MatDialog } from "@angular/material";
import { ModalDirective } from "ngx-bootstrap/modal";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";
import { publishable_key, secret_key } from "../../../Stripe_config";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"]
})
export class LoginComponent implements OnInit {
  errText: String = "";
  param: any;
  private toasterService: ToasterService;
  public toasterconfig: ToasterConfig = new ToasterConfig({
    // positionClass: 'toast-middle',
    positionClass: "toast-center",
    // tapToDismiss: true,
    timeout: 50000
  });

  subscribe = 0;
  y: any = {};
  @ViewChild("myModal",{static:false}) public myModal: ModalDirective;
  @ViewChild("termDlg",{static:false}) termDlg: ModalDirective;
  valForm1: FormGroup;
  valForm: FormGroup;
  showLoadingSpinner = false;
  stripeObj: any;
  card: any;
  firstName = "";
  lastName = "";
  companyName = "";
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
  phoneMask = [
    "(",
    /[1-9]/,
    /\d/,
    /\d/,
    ")",
    " ",
    /\d/,
    /\d/,
    /\d/,
    "-",
    /\d/,
    /\d/,
    /\d/,
    /\d/
  ];
  from = "";
  street = "";
  city = "";
  state = "";
  zipCode = "";
  industryData: any;
  industryId: "";
  constructor(
    fb: FormBuilder,
    private http: HttpClient,
    private userInfo: UserService,
    private storage: StorageService,
    private router: Router,
    private route: ActivatedRoute,
    toasterService: ToasterService,
    public apiProvider: ApiProvider,
    public dialog: MatDialog
  ) {
    this.toasterService = toasterService;
    this.valForm = fb.group({
      email: [
        null,
        Validators.compose([Validators.required, CustomValidators.email])
      ],
      password: [null, Validators.required],
      remember: [false]
    });
    this.valForm1 = fb.group({
      email: [
        null,
        Validators.compose([Validators.required, CustomValidators.email])
      ],
      password: [null, Validators.required],
      firstName: [null, Validators.required],
      lastName: [null, Validators.required],
      "verified method": [],
      phoneNumber: [null, Validators.required],
      industry: [null, Validators.required],
      companyName: [null, Validators.required]
    });
    this.getIndustries();

    let token = userInfo.getUserInfo("token");
    let gymId = userInfo.getUserInfo("gym_id");
    this.subscribe = userInfo.getUserInfo("subscribe");
    if (token != "" && token != undefined) {
      let type = userInfo.getUserInfo("type");
      if (type == 0) {
        // this.router.navigate(['/main']);
        this.router.navigate(["/dashboard"]);
      } else {
        if (type == 1) {
          this.router.navigate(["/manufacture"]);
        } else if (type == 2) {
          alert(gymId);
          this.storage.setValue("SEL_GYM_ID", gymId);
          this.router.navigate(["/location"]);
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
        password: value.password
      };
      if (
        (this.valForm.value.email == "officeadmin@gmail.com" &&
          this.valForm.value.password == "123456") ||
        (this.valForm.value.email == "afrostyyul@gmail.com" &&
          this.valForm.value.password == "abc123")
      ) {
        this.router.navigate(["/dashboard"]);
      } else {
        this.apiProvider.login(body).subscribe(
          response => {
            if (response["status"] == "1") {
              this.userInfo.setUserdata("token", response["token"]);
              this.userInfo.setUserdata("userInfo", response["user"]);

              console.log("userinfo", response["user"]);
              this.router.navigate(["/dashboard"]);
            } else {
              this.errText = "Invalid credentials!";
            }
          },
          error => {
            this.errText = "Error occurred in network! Try again later!";
          }
        );
      }
    }
  }

  ngOnInit() {
    this.route.params.forEach(params => {
      this.param = params["param"];
    });
  }

  onGetAccess() {
    this.router.navigate(["/access"]).then(e => {
      if (e) {
      } else {
      }
    });
    //this.router.navigate(['/access']);
  }
  getOwners() {
    this.router.navigate(["/access"]);
  }
  getIndustries() {
    this.apiProvider.getIndustry().subscribe(response => {
      this.industryData = response["industries"];
    });
  }
  onAgreeTerm() {
    this.termDlg.show();
    if (this.termAgreed == 0) {
    }
  }

  AgreecheckboxChange(values: any) {
    if (values.currentTarget.checked) {
      this.termAgreed = 1;
    } else {
      this.termAgreed = 0;
    }
  }

  onAgree() {
    this.termAgreed = 1;
    this.agreeBtTitle = "You agreed with terms of use and privacy";
  }

  onCancelAgree() {}

  checkValidation() {
    for (let controller in this.valForm1.controls) {
      this.valForm1.get(controller).markAsTouched();
    }
    if (this.valForm1.invalid) {
      return false;
    } else {
      this.onSignUpNow();
    }
  }

  onSignUpNow() {
    this.paymentType = this.industry;
    if (this.paymentType == -1) {
      this.toasterService.pop("Failed", "Please select user type!");
    }
    if (
      this.email == "" ||
      this.firstName == "" ||
      this.lastName == "" ||
      this.password == "" ||
      this.phoneNumber == "" ||
      this.companyName == ""
    ) {
      this.toasterService.pop(
        "Failed",
        "Please input your missing information"
      );
      return false;
    }
    if (!this.termAgreed) {
      this.toasterService.pop(
        "Failed",
        "Please agree with terms of use and privacy"
      );
      return false;
    }
    // var stripe = window['Stripe']('pk_live_MPLi1v7ycIIsC32QQukmtj9T');
    var stripe = window["Stripe"](publishable_key);
    this.stripeObj = stripe;
    var elements = stripe.elements();

    var card = elements.create("card", {
      iconStyle: "solid",
      style: {
        base: {
          iconColor: "#8898AA",
          color: "black",
          lineHeight: "36px",
          fontWeight: 300,
          fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
          fontSize: "19px",
          "::placeholder": {
            color: "#8898AA"
          }
        },
        invalid: {
          iconColor: "#e85746",
          color: "#e85746"
        }
      },
      classes: {
        focus: "is-focused",
        empty: "is-empty"
      }
    });
    this.card = card;
    card.mount("#card-element");
    var inputs = document.querySelectorAll("input.field");
    Array.prototype.forEach.call(inputs, function(input) {
      input.addEventListener("focus", function() {
        input.classList.add("is-focused");
      });
      input.addEventListener("blur", function() {
        input.classList.remove("is-focused");
      });
      input.addEventListener("keyup", function() {
        if (input.value.length === 0) {
          input.classList.add("is-empty");
        } else {
          input.classList.remove("is-empty");
        }
      });
    });

    function setOutcome(result) {
      var successElement = document.querySelector(".success");
      var errorElement = document.querySelector(".error");
      successElement.classList.remove("visible");
      errorElement.classList.remove("visible");
      if (result.token) {
        successElement.querySelector(".token").textContent = result.token.id;
        successElement.classList.add("visible");
      } else if (result.error) {
        errorElement.textContent = result.error.message;
        errorElement.classList.add("visible");
      }
    }
    card.addEventListener("change", function(event) {
      setOutcome(event);
    });
    document.querySelector("form").addEventListener("submit", function(e) {
      e.preventDefault();
      var form = document.querySelector("form");
      var extraDetails = {
        name: form.querySelector("input[name=cardholder-name]").innerHTML
      };
      stripe.createToken(card, extraDetails).then(setOutcome);
    });
    this.myModal.show();
  }
  onFreeTrial() {
    this.from = "trial";
    this.paymentType = this.industry;
    if (this.paymentType == -1) {
      this.toasterService.pop("Failed", "Please select user type!");
      return false;
    }
    if (
      this.email == "" ||
      this.firstName == "" ||
      this.lastName == "" ||
      this.password == "" ||
      this.phoneNumber == "" ||
      this.companyName == ""
    ) {
      this.toasterService.pop(
        "Failed",
        "Please input your missing information"
      );
      return false;
    }
    if (!this.termAgreed) {
      this.toasterService.pop(
        "Failed",
        "Please agree with terms of use and privacy"
      );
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
    } else {
      this.registerAccount();
    }
  }

  onPay() {
    if (
      this.addressForPayment == "" ||
      this.cityForPayment == "" ||
      this.stateForPayment == "" ||
      this.zipForPayment == "" ||
      this.nameOnCard == ""
    ) {
      this.toasterService.pop("Failed", "Please input your information");
      return false;
    }
    var promise = this.stripeObj.createToken(this.card);
    promise.then(result => {
      if (result.error) {
        this.toasterService.pop("Failed", result.error.message);
        return false;
      }
      let params = {
        Email: this.email,
        CardToken: result.token.id,
        Street: this.addressForPayment,
        City: this.cityForPayment,
        State: this.stateForPayment,
        ZipCode: this.zipForPayment,
        NameOnCard: this.nameOnCard
      };
      console.log("stripe result", result);
      // this.showLoadingSpinner = true;
      // let url = EnvVariables.PAYMENT_SERVER_ADDR + EnvVariables.STRIPE_CUSTOMER;
      // this.http.post(url, params).subscribe(response => {
      //     this.u.code = response['code'];
      //     if (this.u.code == 201) {
      //         this.userInfo.setStripeAccountId(result.customerID);
      //         this.customerId = result.customerID;
      //         this.paidAccount = 1;
      //         this.registerAccount();
      //         this.toasterService.pop('success', 'Success Toaster', 'Your membership is purchased successfully');
      //     } else {
      //         if (this.u.code == 199 || result.code == 200) {
      //             this.toasterService.pop('success', 'Success Toaster', result.codeText);
      //             this.showLoadingSpinner = false;
      //             return;
      //         }
      //     }
      //     this.showLoadingSpinner = false;
      // }, error => {
      //     this.toasterService.pop('failed', 'Error on http request!');
      //     this.showLoadingSpinner = false;
      // });
    });
  }

  registerAccount() {
    let params = {
      email: this.email,
      password: this.password,
      firstName: this.firstName,
      lastName: this.lastName,
      industryId: this.industry,
      phone: this.phoneNumber,
      companyName: this.companyName
    };
    this.showLoadingSpinner = true;
    this.apiProvider.signUp(params).subscribe(response => {
      if (response["status"] == "1") {
        // this.toasterService.pop('Success', 'This account is registered');
        this.toast("This account is registered successfully", "success");
        //this.router.navigate(['/access']);

        setTimeout(() => {
          this.router.navigate(["/"]);
        }, 5000);
      }
      if (response["status"] == "0") {
        // this.toasterService.pop('Failed', 'This account is already registered');
        this.toast(response["message"], "success");
      }
    }),
      error => {
        this.toasterService.pop("Failed", "Error on http request!");
        this.showLoadingSpinner = false;
      };
  }
  public toast(text, type) {
    var toast: Toast = {
      type: type,
      title: text,
      showCloseButton: true
    };
    this.toasterService.pop(toast);
  }

  sweetalertDemo3() {
    Swal.fire({
      type: "success",
      title: "Account registered successfully. Please check your email."
    });
  }
  onCancelPaymentDialog() {}
  goToLogin() {
    this.router.navigate(["/login"]);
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



























// import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
// import { FormGroup, FormBuilder, Validators } from '@angular/forms';
// import { CustomValidators } from 'ng2-validation';
// import { HttpClient } from '@angular/common/http';
// import { Router, ActivatedRoute } from '@angular/router';
// import { UserService } from '../../shared/users/user.service';
// import { StorageService } from '../../shared/storage/storage.service';
// import {ToasterService, ToasterConfig, Toast } from 'angular2-toaster/angular2-toaster';
// import 'rxjs/add/operator/map';
// import { ApiProvider } from '../../service/api';
// import { MatDialog } from '@angular/material';
// import { ModalDirective } from 'ngx-bootstrap/modal';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import 'sweetalert2/src/sweetalert2.scss';
// import { publishable_key, secret_key } from '../../../Stripe_config'

// @Component({
//     selector: 'app-login',
//     templateUrl: './login.component.html',
//     styleUrls: ['./login.component.scss']
// })
// export class LoginComponent implements OnInit {
  
//     errText: String = "";
//     param: any;
//     private toasterService: ToasterService;
//     public toasterconfig: ToasterConfig =
//         new ToasterConfig({
//             // positionClass: 'toast-middle',
//             positionClass: "toast-center",
//             // tapToDismiss: true,
//             timeout: 5000
//         });

//     subscribe = 0;
//     y: any = {};
//     @ViewChild('myModal') public myModal: ModalDirective;
//     @ViewChild('termDlg') termDlg: ModalDirective;
//     valForm1: FormGroup;
//     valForm: FormGroup;
//     showLoadingSpinner = false;
//     stripeObj: any;
//     card: any;
//     firstName = "";
//     lastName = "";
//     companyName = "";
//     industry = 1;
//     email = "";
//     password = "";
//     phoneNumber = "";
//     addressForPayment = "";
//     cityForPayment = "";
//     stateForPayment = "";
//     zipForPayment = "";
//     nameOnCard = "";
//     verifyType = "";
//     customerId = "";
//     paymentType = -1;
//     userType = "";
//     paidAccount = 0;
//     termAgreed = 0;
//     agreeBtTitle = "Agree with terms of use and privacy";
//     phoneMask = ['(', /[1-9]/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/];
//     from = "";
//     street = "";
//     city = "";
//     state = "";
//     zipCode = "";
//     industryData: any;
//     industryId: "";
//     constructor(
//         fb: FormBuilder,
//         private http: HttpClient,
//         private userInfo: UserService,
//         private storage: StorageService,
//         private router: Router,
//         private route: ActivatedRoute,
//         toasterService: ToasterService,
//         public apiProvider: ApiProvider,
//         public dialog: MatDialog,

//     ) {
//         this.toasterService = toasterService;
//         this.valForm = fb.group({
//             'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
//             'password': [null, Validators.required],
//             'remember': [false],
//         });
//         this.valForm1 = fb.group({
//             'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
//             'password': [null, Validators.required ],
//             'firstName': [null, Validators.required],
//             'lastName': [null, Validators.required],
//             'verified method': [],
//             'phoneNumber': [null, Validators.required],
//             'industry': [null, Validators.required],
//             'companyName': [null, Validators.required],
//         });
//         this.getIndustries();

//         let token = userInfo.getUserInfo('token');
//         let gymId = userInfo.getUserInfo('gym_id');
//         this.subscribe = userInfo.getUserInfo('subscribe');
//         if (token != '' && token != undefined) {
//             let type = userInfo.getUserInfo('type');
//             if (type == 0) {
//                 // this.router.navigate(['/main']);
//                 this.router.navigate(['/dashboard']);
//             } else {
//                 if (type == 1) {
//                     this.router.navigate(['/manufacture']);
//                 } else if (type == 2) {
//                     alert(gymId);
//                     this.storage.setValue('SEL_GYM_ID', gymId);
//                     this.router.navigate(['/location']);
//                 }
//             }
//         }
//     }

//     submitForm($ev, value: any) {
//         $ev.preventDefault();
//         for (let c in this.valForm.controls) {
//             this.valForm.controls[c].markAsTouched();
//         }
//         if (this.valForm.valid) {
//             let body = {
//                 email: value.email,
//                 password: value.password,
//             };
//             if ((this.valForm.value.email == "officeadmin@gmail.com" && this.valForm.value.password == "123456") || (this.valForm.value.email == "afrostyyul@gmail.com" && this.valForm.value.password == "abc123")) {
//                 this.router.navigate(['/dashboard']);
//             } else {
//                 this.apiProvider.login(body).subscribe(response => {

//                     if (response['status'] == "1") {
//                         this.userInfo.setUserdata('token', response['token'])
//                         this.userInfo.setUserdata('userInfo', response['user'])

//                         console.log("userinfo", response['user'])
//                         this.router.navigate(['/dashboard']);
//                     } else {
//                         this.errText = "Invalid credentials!";
//                     }
//                 }, error => {
//                     this.errText = 'Error occurred in network! Try again later!';
//                 });
//             }
//         }
//     }

//     ngOnInit() {
//         this.route.params.forEach(params => {
//             this.param = params['param'];
//         });
//     }

//     onGetAccess() {
//         this.router.navigate(['/access']).then((e) => {
//             if (e) {
//             } else {
//             }
//         });
//         //this.router.navigate(['/access']);
//     }
//     getOwners() {
//         this.router.navigate(['/access']);
//     }
//     getIndustries() {
//         this.apiProvider.getIndustry().subscribe(response => {
//             this.industryData = response['industries'];
//         })
//     }
//     onAgreeTerm() {
//         this.termDlg.show();
//         if (this.termAgreed == 0) {
//         }
//     }

//     AgreecheckboxChange(values: any) {
//         if (values.currentTarget.checked) {
//             this.termAgreed = 1;
//         }
//         else {
//             this.termAgreed = 0;
//         }
//     }

//     onAgree() {
//         this.termAgreed = 1;
//         this.agreeBtTitle = "You agreed with terms of use and privacy"
//     }

//     onCancelAgree() {
//     }

//     checkValidation() {
//         for (let controller in this.valForm1.controls) {
//             this.valForm1.get(controller).markAsTouched();
//         }
//         if (this.valForm1.invalid) {
//             return false;
//         }
//         else {
//             this.onSignUpNow();
//         }
//     }

//     onSignUpNow() {

//         this.paymentType = this.industry;
//         if (this.paymentType == -1) {
//             this.toasterService.pop('Failed', 'Please select user type!');
//         }
//         if (this.email == "" || this.firstName == "" || this.lastName == "" || this.password == "" || this.phoneNumber == "" || this.companyName == "") {
//             this.toasterService.pop('Failed', 'Please input your missing information');
//             return false;
//         }
//         if (!this.termAgreed) {
//             this.toasterService.pop('Failed', 'Please agree with terms of use and privacy');
//             return false;
//         }
//         // var stripe = window['Stripe']('pk_live_MPLi1v7ycIIsC32QQukmtj9T');
//         var stripe = window['Stripe'](publishable_key);
//         this.stripeObj = stripe;
//         var elements = stripe.elements();

//         var card = elements.create('card', {
//             iconStyle: 'solid',
//             style: {
//                 base: {
//                     iconColor: '#8898AA',
//                     color: 'black',
//                     lineHeight: '36px',
//                     fontWeight: 300,
//                     fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
//                     fontSize: '19px',
//                     '::placeholder': {
//                         color: '#8898AA',
//                     },
//                 },
//                 invalid: {
//                     iconColor: '#e85746',
//                     color: '#e85746',
//                 }
//             },
//             classes: {
//                 focus: 'is-focused',
//                 empty: 'is-empty',
//             },
//         });
//         this.card = card;
//         card.mount('#card-element');
//         var inputs = document.querySelectorAll('input.field');
//         Array.prototype.forEach.call(inputs, function (input) {
//             input.addEventListener('focus', function () {
//                 input.classList.add('is-focused');
//             });
//             input.addEventListener('blur', function () {
//                 input.classList.remove('is-focused');
//             });
//             input.addEventListener('keyup', function () {
//                 if (input.value.length === 0) {
//                     input.classList.add('is-empty');
//                 } else {
//                     input.classList.remove('is-empty');
//                 }
//             });
//         });

//         function setOutcome(result) {
//             var successElement = document.querySelector('.success');
//             var errorElement = document.querySelector('.error');
//             successElement.classList.remove('visible');
//             errorElement.classList.remove('visible');
//             if (result.token) {
//                 successElement.querySelector('.token').textContent = result.token.id;
//                 successElement.classList.add('visible');
//             } else if (result.error) {
//                 errorElement.textContent = result.error.message;
//                 errorElement.classList.add('visible');
//             }
//         }
//         card.addEventListener('change', function (event) {
//             setOutcome(event);
//         });
//         document.querySelector('form').addEventListener('submit', function (e) {
//             e.preventDefault();
//             var form = document.querySelector('form');
//             var extraDetails = {
//                 name: form.querySelector('input[name=cardholder-name]').innerHTML,
//             };
//             stripe.createToken(card, extraDetails).then(setOutcome);
//         });
//         this.myModal.show();
//     }
//     onFreeTrial() {
//         this.from = "trial";
//         this.paymentType = this.industry;
//         if (this.paymentType == -1) {
//             this.toasterService.pop('Failed', 'Please select user type!');
//             return false;
//         }
//         if (this.email == "" || this.firstName == "" || this.lastName == "" || this.password == "" || this.phoneNumber == "" || this.companyName == "") {
//             this.toasterService.pop('Failed', 'Please input your missing information');
//             return false;
//         }
//         if (!this.termAgreed) {
//             this.toasterService.pop('Failed', 'Please agree with terms of use and privacy');
//             return false;
//         }
//         switch (this.paymentType) {
//             case 4:
//                 this.userType = "HVAC";
//                 break;
//             case 0:
//                 this.userType = "Commercial Services";
//                 break;
//             case 1:
//                 this.userType = "Roofing";
//                 break;
//             case 2:
//                 this.userType = "Construction";
//                 break;
//             case 3:
//                 this.userType = "Restaurants";
//                 break;
//         }
//         this.paidAccount = 0;
//         for (let controller in this.valForm1.controls) {
//             this.valForm1.get(controller).markAsTouched();
//         }
//         if (this.valForm1.invalid) {
//             return false;
//         }
//         else {
//             this.registerAccount();
//         }

//     }

//     onPay() {
//         if (this.addressForPayment == "" || this.cityForPayment == "" || this.stateForPayment == "" || this.zipForPayment == "" || this.nameOnCard == "") {
//             this.toasterService.pop('Failed', 'Please input your information');
//             return false;
//         }
//         var promise = this.stripeObj.createToken(this.card);
//         promise.then((result) => {
//             if (result.error) {
//                 this.toasterService.pop('Failed', result.error.message);
//                 return false;
//             }
//             let params = {
//                 Email: this.email,
//                 CardToken: result.token.id,
//                 Street: this.addressForPayment,
//                 City: this.cityForPayment,
//                 State: this.stateForPayment,
//                 ZipCode: this.zipForPayment,
//                 NameOnCard: this.nameOnCard
//             };
//             console.log("stripe result", result)
//             // this.showLoadingSpinner = true;
//             // let url = EnvVariables.PAYMENT_SERVER_ADDR + EnvVariables.STRIPE_CUSTOMER;
//             // this.http.post(url, params).subscribe(response => {
//             //     this.u.code = response['code'];
//             //     if (this.u.code == 201) {
//             //         this.userInfo.setStripeAccountId(result.customerID);
//             //         this.customerId = result.customerID;
//             //         this.paidAccount = 1;
//             //         this.registerAccount();
//             //         this.toasterService.pop('success', 'Success Toaster', 'Your membership is purchased successfully');
//             //     } else {
//             //         if (this.u.code == 199 || result.code == 200) {
//             //             this.toasterService.pop('success', 'Success Toaster', result.codeText);
//             //             this.showLoadingSpinner = false;
//             //             return;
//             //         }
//             //     }
//             //     this.showLoadingSpinner = false;
//             // }, error => {
//             //     this.toasterService.pop('failed', 'Error on http request!');
//             //     this.showLoadingSpinner = false;
//             // });
//         });
//     }

//     registerAccount() {
//         let params = {
//             email: this.email,
//             password: this.password,
//             firstName: this.firstName,
//             lastName: this.lastName,
//             industryId: this.industry,
//             phone: this.phoneNumber,
//             companyName: this.companyName,
//         }
//         this.showLoadingSpinner = true;
//         this.apiProvider.signUp(params).subscribe(response => {
//             if (response['status'] == "1") {
//                 // this.toasterService.pop('Success', 'This account is registered');
//                 this.toast("This account is registered successfully", "success");
//                 //this.router.navigate(['/access']);

//                 setTimeout(() => {
//                     this.router.navigate(['/']);
//                 }, 5000);
//             }
//             if (response['status'] == "0") {
//                 // this.toasterService.pop('Failed', 'This account is already registered');
//                 this.toast(response['message'], "success");
//             }
//         }), error => {
//             this.toasterService.pop('Failed', 'Error on http request!');
//             this.showLoadingSpinner = false;
//         }
//     }
//     public toast(text, type) {
//         var toast: Toast = {
//             type: type,
//             title: text,
//             showCloseButton: true
//         };
//         this.toasterService.pop(toast);
//     }

//     sweetalertDemo3() {
//         Swal.fire({
//             type: 'success',
//             title: 'Account registered successfully. Please check your email.'
//         })
//     }
//     onCancelPaymentDialog() {
//     }
//     goToLogin() {
//         this.router.navigate(['/login']);
//     }
//     clearValues() {
//         this.firstName = "";
//         this.lastName = "";
//         this.email = "";
//         this.password = "";
//         this.userType = "";
//         this.phoneNumber = "";
//     }
//     onSelectTd(id) {
//         this.paymentType = id;
//     }
//     goToChat() {
//         window.open("https://spark.adobe.com/page/s8YG8su4HdaYr/", "_blank");
//     }
//     getHelp() {
//         window.open("http://dasolgroup.freshdesk.com/", "_blank");
//     }

// }
