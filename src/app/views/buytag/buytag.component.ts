import { validate } from 'codelyzer/walkerFactory/walkerFn';
import { Component, OnInit, ViewChild } from '@angular/core';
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
declare var Stripe: any;
import { publishable_key, secret_key } from '../../../Stripe_config'
import { ApiProvider } from '../../service/api';
@Component({
    selector: 'app-buytag',
    templateUrl: './buytag.component.html',
    styleUrls: ['./buytag.component.scss']
})
export class BuyTagComponent {
    @ViewChild('buyDlg') buyDlg: ModalComponent;

    public config: ToasterConfig = new ToasterConfig({
        positionClass: 'toast-bottom-right'
    });
    public tagList: Array<any> = [];
    Name="";
    addressForPayment = "";
    cityForPayment = "";
    stateForPayment = "";
    zipForPayment = "";
    curTagCnt = 0;
    buyTagCnt = 0;
    tax:any;
    isAdmin = 0;

    cardId: any;
    stripeObj: any;
    cardData:any;
    card_id:any;
    sales:any;
    tagData:any;
    name:any;
    constructor(
        public colors: ColorsService,
        public http: Http,
        private route: ActivatedRoute,
        private router: Router,
        public apiProvider:ApiProvider,
        public userinfo: UserService,
        private storage: StorageService,
        private mdToast: ToasterService,
        private location: Location
    ) {
        this.getTags();
        this.getCompanyCards();
    }

    ngOnInit() {
        // this.addressForPayment = this.userInfo.getUserInfo('card_street');
        // this.cityForPayment = this.userInfo.getUserInfo('card_city');
        // this.stateForPayment = this.userInfo.getUserInfo('card_state');
        // this.zipForPayment = this.userInfo.getUserInfo('card_zip_code');
        this.buyTagCnt = 0;
        
    }

    getCompanyCards() {
        this.apiProvider.apitoken = JSON.parse(this.userinfo.getUserData('token'))
        this.apiProvider.getCompanyCards().subscribe(response => {
          console.log("cards", response)
          if (response['status'] == "1") {
            this.cardData = response['cards'];
          }
        })
      }
      getTags(){
        this.apiProvider.apitoken = JSON.parse(this.userinfo.getUserData('token'))
        this.apiProvider.getTags().subscribe(response => {
          console.log("cardtagss", response)
          if (response['status'] == "1") {
            this.tagData = response['orders'];
          }
        })
      }
    onBuyTag() {
        this.buyDlg.open();
    }

    onConfirmBuy() {
        this.addTags()
    }
    addCard(event:any){

    }
    selectCard(name){
        console.log("card ", name);
        var id = this.cardData.find(x => x.ending == name);
        this.card_id = id._id;
        console.log("card iIDdddddd", id._id);
        // var id = this.cardData.find(x => x.ending == value);
        // this.card_id = id._id;
        // console.log("card iIDdddddd", id._id);
    }
    setSales()
    {
        this.sales=(this.buyTagCnt * 5).toFixed(2);
        this.tax = (this.buyTagCnt * 5 * 0.0825).toFixed(2)
    }

    addTags(){
        this.apiProvider.apitoken = JSON.parse(this.userinfo.getUserData('token'));
        let param = {
            noOfTags: this.buyTagCnt,
            total: this.sales,
            tax:this.tax,
            cardId :this.card_id ,
            street:this.addressForPayment,
            city :this.cityForPayment,
            state:this.stateForPayment,
            zipCode:this.zipForPayment,
        }
        console.log("param",param)
        this.apiProvider.placeOrder(param).subscribe(response => {
          console.log("cardsss", response)
          if (response['status'] == "1") {
            this.toast(response['message'], "success");
            this.getTags();
          }
          this.buyDlg.close();
        })
      }
    onCancelBuy() {
        this.buyDlg.close();
    }

    public toast(text, type) {
        var toast: Toast = {
            type: type,
            title: text,
            showCloseButton: true
        };

        this.mdToast.pop(toast);
    }
    goToInvoice() {
        this.router.navigate(['/main/taginvoice']);
    }
    goBack() {
        this.location.back();
    }
}