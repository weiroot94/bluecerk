import { Component, OnInit,ViewChild } from '@angular/core';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { StorageService } from '../../shared/storage/storage.service';
@Component({
  selector: 'app-billing-method',
  templateUrl: './billing-method.component.html',
  styleUrls: ['./billing-method.component.scss']
})
export class BillingMethodComponent implements OnInit {
  @ViewChild('cardDlg') cardDlg: ModalComponent;
  @ViewChild('viewCard') viewCard: ModalComponent;

  address:any;
  bsValue:any;
  cvv:any;
  cardInfo: any = {};
  list:any=[];
  cardname:any;
  cardnumber:any;
  Viewname:any;
  Viewcardnumber:any;
  Viewbsvalue:any;
  Viewaddress:any;
  Viewcvv:any;
  public cardList: Array<any> = [];
  constructor(private storage: StorageService,) { 
    console.log("cardlist111",this.storage.getValue('cardlist'))
  }

  ngOnInit() {
  }
  onCreateCard(){
    this.cardDlg.open();
    this.cardInfo.cardname="";
    this.cardInfo.cardnumber="";
    this.cardInfo.address="";
    this.cardInfo.bsValue="";
    this.cardInfo.cvv="";
  }
  onConfirmCard(){
    this.cardDlg.close();
    this.list={cardname : this.cardInfo.cardname,cardnumber :this.cardInfo.cardnumber,address:this.cardInfo.address,cvv:this.cardInfo.cvv,bsvalue:this.cardInfo.bsValue};
    this.cardList.push(this.list);
    console.log("card list34567",this.list)
    this.storage.setValue("cardlist---",this.cardList)
  }
  onCancelCard(){
    this.cardDlg.close();
  }
  viewcard(item){
    console.log("item----",item)
    this.viewCard.open();
    this.Viewname=item.cardname;
    this.Viewcardnumber=item.cardnumber;
    this.Viewbsvalue=item.bsvalue;
    this.Viewaddress=item.address;
    this.Viewcvv=item.cvv;
    
    // console.log("cardlist111",this.storage.getValue('cardlist'))

  }
  onConfirmviewCard(){
      this.viewCard.close();
  }
  onCancelviewCard(){
    this.viewCard.close();
  }
  onDelete(item){
    this.cardList.pop();

  }
}
