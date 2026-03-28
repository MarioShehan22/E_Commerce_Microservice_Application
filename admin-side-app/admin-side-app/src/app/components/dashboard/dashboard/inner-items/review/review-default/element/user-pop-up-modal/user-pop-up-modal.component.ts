import {Component, Inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose, MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";
import {UserService} from "../../../../../../../services/user-service.service";

@Component({
  selector: 'app-user-pop-up-modal',
  standalone: true,
  imports: [
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatDialogTitle,
    MatDialogContent
  ],
  templateUrl: './user-pop-up-modal.component.html',
  styleUrl: './user-pop-up-modal.component.scss'
})
export class UserPopUpModalComponent {
  userData: any;
  constructor(
    private dialogRef: MatDialogRef<UserPopUpModalComponent>,
    private userService: UserService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.loadUserData(this.data?.id);
  }

  private loadUserData(id: any) {
    this.userService.findUser(id).subscribe(
      response => {
        this.userData = JSON.stringify(response?.data);
        console.log(response);
        console.log(response?.data);
      },
      error => {
        console.log(error);
      }
    );
  }
}
