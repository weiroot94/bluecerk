import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { StorageService } from '../../shared/storage/storage.service';
import { ApiProvider } from '../../service/api';
import { UserService } from '../../shared/users/user.service';
import { ToasterService, Toast ,ToasterConfig} from 'angular2-toaster/angular2-toaster';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { publishable_key, secret_key } from '../../../Stripe_config'
@Component({
  selector: 'app-subscribe-user',
  templateUrl: './subscribe-user.component.html',
  styleUrls: ['./subscribe-user.component.scss']
})
export class SubscribeUserComponent implements OnInit {
  @ViewChild('cardDlg') cardDlg: ModalDirective;
  @ViewChild('viewCard') viewCard: ModalComponent;
  
  public config: ToasterConfig = new ToasterConfig({
    positionClass: 'toast-bottom-right'
});
  // Viewname: any;
  // Viewcardnumber: any;
  // Viewbsvalue: any;
  // Viewaddress: any;
  // ViewCity: any;
  // ViewState: any;
  // ViewZipcode: any;
  // Viewcvv: any;
  // ViewCard: any;
  // lastDigit: any;
  // card: any;
  // addressForPayment = "";
  // cityForPayment = "";
  // stateForPayment = "";
  // zipForPayment = "";
  // nameOnCard = "";
  // stripeObj: any;
  // token: any;
  // ending: any;
  // card_id:any;
  // items = [
  //   { 'id': 1, 'name': 'Visa' },
  //   { 'id': 2, 'name': 'Mastercard' },
  //   { 'id': 3, 'name': 'Discover' },
  //   { 'id': 4, 'name': ' American Express' },
  // ];
  // public cardList: Array<any> = [];
  // public mm: any;
  // months = [
  //   { val: '01', name: 'Jan' },
  //   { val: '02', name: 'Feb' },
  //   { val: '03', name: 'Mar' },
  //   { val: '04', name: 'Apr' },
  //   { val: '05', name: 'May' },
  //   { val: '06', name: 'Jun' },
  //   { val: '07', name: 'Jul' },
  //   { val: '08', name: 'Aug' },
  //   { val: '09', name: 'Sep' },
  //   { val: '10', name: 'Oct' },
  //   { val: '11', name: 'Nov' },
  //   { val: '12', name: 'Dec' }
  // ];


  // public years: number[] = [];
  // public yy: number;
  // cardData: any;

  noadmins:any = "";
  nomanagers:any = "";
  notechnicians:any = "";

  constructor(private storage: StorageService, public apiProvider: ApiProvider, public userInfo: UserService,  private mdToast: ToasterService, ) {
    
  }

  ngOnInit() {
    
  }

  getSubscriptions(){

    this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
        // let param = new FormData();
        // param.append('', );
        let param = { "noOfOfficeAdmins": this.noadmins, "noOfManagers": this.nomanagers, "noOfTechnicians": this.notechnicians}
        this.apiProvider.buySubscription(param).subscribe(data => {

              console.log(data);
              if(data["status"] == 0){
                this.toast(data["message"], "failed");
              }else{
                this.toast(data["message"], "success");
                this.noadmins = "";
                this.nomanagers = "";
                this.notechnicians = "";
              }
              
        });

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
