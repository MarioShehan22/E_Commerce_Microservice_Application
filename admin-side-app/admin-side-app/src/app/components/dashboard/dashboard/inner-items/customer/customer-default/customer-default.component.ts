import { AfterViewInit, Component,
  OnInit, ViewChild,
  OnDestroy }                      from '@angular/core';
import { MatButton }                      from '@angular/material/button';
import { NgForOf, NgIf }                  from '@angular/common';
import { MatPaginator, PageEvent }        from '@angular/material/paginator';
import { FormControl, FormGroup,
  ReactiveFormsModule }            from '@angular/forms';
import { debounceTime, Subscription }     from 'rxjs';
import { ChartComponent,
  ApexAxisChartSeries, ApexChart,
  ApexXAxis, ApexDataLabels,
  ApexTitleSubtitle, ApexStroke,
  ApexGrid,
  NgApexchartsModule }             from 'ng-apexcharts';
import { CustomersService }               from '../../../../../services/customers.service';

export type ChartOptions = {
  series:      ApexAxisChartSeries;
  chart:       ApexChart;
  xaxis:       ApexXAxis;
  dataLabels:  ApexDataLabels;
  grid:        ApexGrid;
  stroke:      ApexStroke;
  title:       ApexTitleSubtitle;
};

@Component({
  selector: 'app-customer-default',
  standalone: true,
  imports: [
    MatButton, NgForOf, NgIf,
    MatPaginator, ReactiveFormsModule,
    NgApexchartsModule
  ],
  templateUrl: './customer-default.component.html',
  styleUrl: './customer-default.component.scss'
})
export class CustomerDefaultComponent implements AfterViewInit, OnInit, OnDestroy {

  mform = new FormGroup({ text: new FormControl('') });
  obs!: Subscription;
  controlsOn: boolean = false;
  page:        number  = 0;
  size:        number  = 10;
  searchText:  string  = '';
  dataArray:   any[]   = [];
  count:       number  = 0;

  // @ts-ignore
  @ViewChild('chart') chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;

  constructor(private customerService: CustomersService) {
    this.chartOptions = {
      series: [{
        name: 'Customer Count',
        data: [10, 41, 35, 51, 49, 62, 69, 10, 41, 35, 51, 49],
        color: '#8E44AD'
      }],
      chart: {
        type: 'line',
        height: 100,
        animations: { enabled: true, easing: 'linear', speed: 1000 },
        zoom:      { enabled: false },
        sparkline: { enabled: true },
        toolbar:   { show: false }
      },
      dataLabels: { enabled: false },
      stroke:     { curve: 'straight', width: 1, colors: ['#8E44AD'] },
      title:      { text: '', align: 'left' },
      grid:       { show: false },
      xaxis: {
        categories: ['Jan','Feb','Mar','Apr','May','Jun',
          'Jul','Aug','Sep','Oct','Nov','Dec']
      }
    };
  }

  ngAfterViewInit(): void {
    this.controlsOn = true;
  }

  ngOnInit(): void {
    // ✅ Debounce search
    this.obs = this.mform.valueChanges
      .pipe(debounceTime(800))
      .subscribe(data => {
        this.searchText = data.text || '';
        this.page = 0; // ✅ reset to first page on search
        this.loadCustomers();
      });

    this.loadCustomers();
  }

  ngOnDestroy(): void {
    this.obs?.unsubscribe(); // ✅ prevent memory leak
  }

  private loadCustomers(): void {
    this.customerService.findCustomers(this.page, this.size, this.searchText)
      .subscribe({
        next: (response) => {
          // ✅ handle both response shapes
          const data = response?.data || response;
          this.dataArray = data?.dataList || [];
          this.count     = data?.count    || 0;
        },
        error: (err) => console.error('Failed to load customers:', err)
      });
  }

  // ✅ Toggle user status
  toggleStatus(customer: any): void {
    const newStatus = !customer.status;
    this.customerService.updateStatus(customer.userId, newStatus).subscribe({
      next: () => {
        customer.status = newStatus; // ✅ update locally without reload
      },
      error: (err) => console.error('Status update failed:', err)
    });
  }

  getServerData(pageData: any): void {
    this.page = pageData.pageIndex;
    this.size = pageData.pageSize;
    this.loadCustomers();
  }
}
