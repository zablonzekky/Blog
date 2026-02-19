import { Component, OnInit } from '@angular/core';
import { BlogService } from '../blog.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Blog } from '../blog';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-list',
  standalone: true,
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
  blogs: Blog[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.loadBlogs();
  }

  loadBlogs(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.blogService.getAll().subscribe({
      next: (data: Blog[]) => {
        this.blogs = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load posts right now. Please try again.';
        this.isLoading = false;
      }
    });
  }

  deleteBlog(blog: Blog): void {
    if (!blog._id) {
      return;
    }

    this.blogService.delete(blog._id).subscribe({
      next: () => {
        this.blogs = this.blogs.filter((b) => b._id !== blog._id);
      },
      error: () => {
        this.errorMessage = 'Delete failed. Refresh and try again.';
      }
    });
  }
}
