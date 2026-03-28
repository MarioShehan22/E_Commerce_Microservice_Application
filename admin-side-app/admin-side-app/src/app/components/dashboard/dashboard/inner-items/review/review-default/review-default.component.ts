import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ReviewsService} from "../../../../../services/reviews.service";
import {MatPaginator} from "@angular/material/paginator";
import {DatePipe, NgForOf} from "@angular/common";
import {MatButton} from "@angular/material/button";
import {ReviewBottomSheetComponent} from "./element/review-bottom-sheet/review-bottom-sheet.component";
import {MatBottomSheet} from "@angular/material/bottom-sheet";
import {UserPopUpModalComponent} from "./element/user-pop-up-modal/user-pop-up-modal.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-review-default',
  standalone: true,
  imports: [
    MatPaginator,
    DatePipe,
    NgForOf,
    MatButton,
  ],
  templateUrl: './review-default.component.html',
  styleUrl: './review-default.component.scss'
})
export class ReviewDefaultComponent implements AfterViewInit,OnInit{
  page: any = 0;
  size: any = 10;
  dataArray: any[] = [];
  count = 0;

  constructor(private reviewsService: ReviewsService,private bottomSheet:MatBottomSheet, private dialog: MatDialog) {
  }

  ngAfterViewInit(): void {

  }

  ngOnInit(): void {
    this.loadData();
  }

  private loadData() {
    this.reviewsService.loadData(this.page, this.size).subscribe(response => {
      console.log(response);
      this.dataArray = response?.dataList;
      this.count = response?.count;
    })
  }

  getServerData(pageData: any) {
    this.page = pageData.pageIndex;
    this.size = pageData.pageSize;
    this.loadData();
  }

  showProduct(id: any) {
    // need to implement the code
  }

  showReview(review: any) {
    this.bottomSheet.open(ReviewBottomSheetComponent, {
      data: {review: review}
    });
  }

  findUser(userId: any) {
    let matDialogRef = this.dialog.open(UserPopUpModalComponent, {
      data:{id:userId},
      disableClose:true
    });
    console.log(this.dataArray);
    matDialogRef.afterClosed().subscribe(response => {
    })
  }
}
