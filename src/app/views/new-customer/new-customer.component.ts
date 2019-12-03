import { Component, ViewEncapsulation , ViewChild,ElementRef,NgZone} from "@angular/core";
import { Http } from "@angular/http";
import { ToasterService, Toast, ToasterConfig } from "angular2-toaster";
import { ColorsService } from "../../shared/colors/colors.service";
import { UserService } from "../../shared/users/user.service";
import { Router } from "@angular/router";
import { ModalComponent } from "ng2-bs3-modal/ng2-bs3-modal";
import { ApiProvider } from "../../service/api";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { CustomValidators } from "ng2-validation";
import { MapsAPILoader, MouseEvent } from '@agm/core';

@Component({
  selector: "app-add-customer",
  templateUrl: "./new-customer.component.html",
  styleUrls: ["./new-customer.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class NewCustomerComponent {
  @ViewChild('search')
  public searchElementRef: ElementRef;
  public config: ToasterConfig = new ToasterConfig({
    positionClass: "toast-bottom-right"
  });
  //gmap
  title: string = "AGM project";
  latitude: number ;
  longitude: number ;
  zoom: number ;
  private geoCoder;
  address:any=[];
  newAddress:any;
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
    fb: FormBuilder,
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone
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
    this.setCurrentLocation();

   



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
        this.address={"state":this.state,"city":this.city}
        console.log(this.address)
       // this.getAddress(this.address);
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
  addAddress(){
    this.address={"state":this.state,"city":this.city,"street":this.street}
    console.log(this.address)
    this.latitude = this.address.latitude;
    this.longitude = this.address.logitude;
    console.log(this.latitude)
    console.log(this.longitude)
    this.getAddress()
  }
  onConfirmCustomer() {
    //this.addCustomerToServer();
    this.addAddress()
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
  private setCurrentLocation() {
  
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 15;
        console.log("/logitude....",this.latitude,this.latitude);
        //this.getAddress(this.latitude,this.longitude) 
      });
     
    }
  }

 
  getAddress() {
    
    // this.geoCoder.geocode({ 'location': { lat: latitude, lng: longitude } }, (results, status) => {
      console.log(this.address)
    //   var geocoder = new google.maps.Geocoder();
    // geocoder.geocode({ 'address': "kolhapur,maharashtra" }, (results, status) => {
    //   console.log(results);
    //   console.log(status);
    //   // if (status === 'OK') {
    //   //   if (results[0]) {
    //   //     this.zoom = 12;
    //   //     this.newAddress = results[0].formatted_address;
    //   //   } else {
    //   //     window.alert('No results found');
    //   //   }
    //   // } else {
    //   //   window.alert('Geocoder failed due to: ' + status);
    //   // }
 
    // });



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
// markers: Marker[] = [
//   {
//     lat:this.state,
//     lng: this.state,
//     label: "S",
//     draggable: false,
//     title:this.state
//   }
// ];
// }

// just an interface for type safety. gmap
interface Marker {
  lat: number;
  lng: number;
  label?: string;
  draggable: boolean;
  title: string;
}

