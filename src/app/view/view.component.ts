import { Component, OnInit } from '@angular/core';
import { BlogService } from '../blog.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Blog } from '../blog';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent implements OnInit {
  id = '';
  blog?: Blog;
  isLoading = true;
  errorMessage = '';

  constructor(public blogService: BlogService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.blogService.find(this.id).subscribe({
      next: (data: Blog) => {
        this.blog = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load this post.';
        this.isLoading = false;
      }
    });
  }
}
