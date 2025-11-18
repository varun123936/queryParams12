import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-my-list',
  templateUrl: './my-list.component.html',
  styleUrls: ['./my-list.component.css']
})
export class MyListComponent implements OnInit {
filter = '';
  items = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple'];
  filteredItems = [...this.items];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    // Read filter value from query params on load and apply it
    this.route.queryParams.subscribe(params => {
      this.filter = params['filter'] || '';
      this.applyFilter();
    });
  }

  onFilterChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.filter = value;

    // Update the URL query parameter without reloading the page
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { filter: this.filter || null }, // remove param if empty
      queryParamsHandling: 'merge',
    });

    this.applyFilter();
  }

  applyFilter() {
    if (!this.filter) {
      this.filteredItems = [...this.items];
    } else {
      const lowerFilter = this.filter.toLowerCase();
      this.filteredItems = this.items.filter(item =>
        item.toLowerCase().includes(lowerFilter)
      );
    }
  }
}
