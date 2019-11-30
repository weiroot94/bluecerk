import { Component, ViewEncapsulation } from "@angular/core";
import { Http } from "@angular/http";
import { ToasterService, Toast, ToasterConfig } from "angular2-toaster";
import { ColorsService } from "../../shared/colors/colors.service";
import { UserService } from "../../shared/users/user.service";
import { Router } from "@angular/router";
import { ModalComponent } from "ng2-bs3-modal/ng2-bs3-modal";
import { ApiProvider } from "../../service/api";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { CustomValidators } from "ng2-validation";

@Component({
  selector: "app-add-customer",
  templateUrl: "./new-customer.component.html",
  styleUrls: ["./new-customer.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class NewCustomerComponent {
  public config: ToasterConfig = new ToasterConfig({
    positionClass: "toast-bottom-right"
  });
  //gmap
  title: string = "";
  lat: number = 37.431489;
  lng: number = -122.163719;
  zoom: number = 11;
  //form
  name: any;
  email: any;
  contactName: any;
  phone: any;
  street: any;
  city: any;
  state: any;
  zipCode: any;
  customer: any;
  customerdata: any;
  userdata: any;
  role: any;
  searchOpt: any = {
    name: ""
  };
  flag: any;
  customerId: any;

  customerFrom: FormGroup;

  constructor(
    public colors: ColorsService,
    public http: Http,
    private router: Router,
    private userInfo: UserService,
    private mdToast: ToasterService,
    public apiProvider: ApiProvider,
    fb: FormBuilder
  ) {
    //this.getCustomer('true', 'false');
    //this.userdata = JSON.parse(this.userInfo.getUserData('userInfo'));
    // this.role = this.userdata['permissions']['role'];
    this.customerFrom = fb.group({
      email: [
        null,
        Validators.compose([Validators.required, CustomValidators.email])
      ],
      name: [null, Validators.required]
    });
  }
  addCustomerToServer() {
    this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData("token"));
    let params = {
      email: this.email,
      name: this.name,
      contactName: this.contactName,
      phone: this.phone,
      city: this.city,
      state: this.state,
      street: this.street,
      zipCode: this.zipCode
    };
    this.apiProvider.createCustomer(params).subscribe(response => {
      if (response["status"] == "1") {
        this.toast(response["message"], "success");
        //this.getCustomer("true", "false");
        this.email = "";
        this.name = "";
        this.contactName = "";
        this.phone = "";
        this.city = "";
        this.state = "";
        this.street = "";
        this.zipCode = "";
      } else {
        this.toast(response["message"], "danger");
      }
    });
  }
  onConfirmCustomer() {
    this.addCustomerToServer();
  }
  public toast(text, type) {
    var toast: Toast = {
      type: type,
      title: text,
      showCloseButton: true
    };
    this.mdToast.pop(toast);
  }
  onCancelCustomer(){
    
  }

  //gmap
  markers: Marker[] = [
    {
      lat: 37.431489,
      lng: -122.163719,
      label: "S",
      draggable: false,
      title: "Stanford"
    }
  ];
}

// just an interface for type safety. gmap
interface Marker {
  lat: number;
  lng: number;
  label?: string;
  draggable: boolean;
  title: string;
}
