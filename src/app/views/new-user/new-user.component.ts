import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ModalComponent } from 'ng2-bs3-modal/ng2-bs3-modal';
import { UserService } from '../../shared/users/user.service';
import { StorageService } from '../../shared/storage/storage.service';
import { ApiProvider } from '../../service/api';
import { ToasterService, Toast, ToasterConfig } from 'angular2-toaster';
import { FormGroup, FormBuilder, Validators, EmailValidator } from '@angular/forms';
import { CustomValidators } from 'ng2-validation';
@Component({
  selector: 'app-new-user',
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.scss']
})
export class NewUserComponent implements OnInit {
  @ViewChild('groupDlg') groupDlg: ModalComponent;
  public config: ToasterConfig = new ToasterConfig({
    positionClass: 'toast-bottom-right'
  });
  techlist = [
    { No: 1, techName: "tester" },
    { No: 2, techName: "test" },
    { No: 3, techName: "tested" }
  ]
  Group: any;
  // new api
  email: '';
  password: '';
  firstName: '';
  lastName: '';
  phone: '';
  managerData: '';
  managerFrom: FormGroup;
  constructor(private router: Router, private userInfo: UserService, private storage: StorageService, public apiProvider: ApiProvider, private mdToast: ToasterService, fb: FormBuilder, ) {
    console.log("techlist", this.techlist)

    this.managerFrom = fb.group({
      'email': [null, Validators.compose([Validators.required, CustomValidators.email])],
      'firstName': [null, Validators.required],
      'lastName': [null, Validators.required],
      'password': [null, Validators.required],
      'phone': [null, Validators.required],
    });
  }

  ngOnInit() {
  }
  addGroup() {
    this.groupDlg.open();
  }
  onConfirmAdd() {
    this.groupDlg.close();
  }
  onCancelAdd() {
    this.groupDlg.close();
  }
  getManager() {
    this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'));
    this.apiProvider.getManager().subscribe(response => {
      console.log("manager response data", response)
      if (response['status'] == '1') {
        this.managerData = response['users'];
      }

    })
  }

  onConfirmManager() {
    this.apiProvider.apitoken = JSON.parse(this.userInfo.getUserData('token'))
    let params = {
      email: this.email,
      password: this.password,
      firstName: this.firstName,
      lastName: this.lastName,
      phone: this.phone
    }
    this.apiProvider.createManager(params).subscribe(response => {
      console.log("manager response", response)
      if (response['status'] == '1') {
        this.toast("Success on creating manager!", "success");
        this.router.navigate(['/manager']);
        this.getManager();
      }
      else {
        // this.toast("Parameters missing!", "danger");
        this.toast("All Fields Required", "danger");
      }
    })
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
