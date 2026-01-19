import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { 
  Chart, 
  ChartConfiguration, 
  ChartType,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);
@Component({
  selector: 'app-month-expense-chart',
  standalone: false,
  templateUrl: './month-expense-chart.html',
  styleUrl: './month-expense-chart.scss'
})
export class MonthExpenseChart implements OnInit, OnDestroy {
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;
  public chart: Chart | undefined;
  
  // Sample data - replace this with your actual data from a service
  private monthlyExpenses = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Food',
        data: [450, 520, 480, 510, 490, 530],
        backgroundColor: '#FF6B6B',
        borderColor: '#FF6B6B',
        borderWidth: 0
      },
      {
        label: 'Transportation',
        data: [200, 180, 220, 190, 210, 200],
        backgroundColor: '#4ECDC4',
        borderColor: '#4ECDC4',
        borderWidth: 0
      },
      {
        label: 'Entertainment',
        data: [150, 200, 180, 220, 170, 190],
        backgroundColor: '#45B7D1',
        borderColor: '#45B7D1',
        borderWidth: 0
      },
      {
        label: 'Utilities',
        data: [300, 300, 320, 310, 300, 315],
        backgroundColor: '#FFA07A',
        borderColor: '#FFA07A',
        borderWidth: 0
      },
      {
        label: 'Healthcare',
        data: [100, 150, 80, 120, 90, 110],
        backgroundColor: '#98D8C8',
        borderColor: '#98D8C8',
        borderWidth: 0
      },
      {
        label: 'Other',
        data: [120, 90, 110, 100, 130, 95],
        backgroundColor: '#BFACE2',
        borderColor: '#BFACE2',
        borderWidth: 0
      }
    ]
  };

  ngOnInit(): void {
    // Data initialization happens here
  }

  ngAfterViewInit(): void {
    // Create chart after view is initialized
    this.createChart();
  }

  private createChart(): void {
    if (!this.chartCanvas) {
      console.error('Canvas element not found');
      return;
    }

    const canvas = this.chartCanvas.nativeElement;

    const config: ChartConfiguration = {
      type: 'bar' as ChartType,
      data: this.monthlyExpenses,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            grid: {
              display: false
            },
            ticks: {
              font: {
                size: 12,
                weight: 500
              }
            }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              font: {
                size: 12
              },
              callback: function(value) {
                return '$' + value;
              }
            }
          }
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              usePointStyle: true,
              pointStyle: 'circle',
              font: {
                size: 13,
                weight: 500
              }
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            cornerRadius: 8,
            titleFont: {
              size: 14,
              weight: 'bold'
            },
            bodyFont: {
              size: 13
            },
            callbacks: {
              label: function(context) {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                label += '$' + (context.parsed?.y ?? 0).toFixed(2);
                return label;
              },
              footer: function(tooltipItems) {
                let sum = 0;
                tooltipItems.forEach(function(tooltipItem) {
                  sum += (tooltipItem.parsed?.y ?? 0);
                });
                return 'Total: $' + sum.toFixed(2);
              }
            }
          }
        },
        interaction: {
          mode: 'index',
          intersect: false
        }
      }
    };

    this.chart = new Chart(canvas, config);
  }

  // Method to update chart data dynamically
  public updateChartData(newData: any): void {
    if (this.chart) {
      this.chart.data = newData;
      this.chart.update();
    }
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}