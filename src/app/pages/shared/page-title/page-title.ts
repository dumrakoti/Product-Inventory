import { Component, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-page-title',
  imports: [RouterModule],
  templateUrl: './page-title.html',
  styleUrl: './page-title.scss',
})
export class PageTitle implements OnInit {
  @Input() title: string | any;

  ngOnInit(): void {

  }
}
