import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SubaccountService } from './subaccount.service';
import { Subaccount } from './subaccount.types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private svc = inject(SubaccountService);

  items: Subaccount[] = [];
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.loading = true;
    this.error = null;

    this.svc.list().subscribe({
      next: (res) => {
        this.items = res.items;
        this.loading = false;
      },
      error: (err: Error) => {
        this.error = err.message ?? 'Unknown error';
        this.loading = false;
      }
    });
  }
}
