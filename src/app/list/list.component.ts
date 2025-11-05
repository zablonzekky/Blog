import { Component, OnInit } from '@angular/core';
import { BlogService } from '../blog.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Location } from '@angular/common';
import { Blog } from '../blog';

@Component({
  imports: [CommonModule, RouterModule], 
  selector: 'app-list',
  standalone: true,
  templateUrl: './list.component.html',
  // styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
  blogs: Blog[] = []; // initialize as empty array

  constructor(
    private blogService: BlogService, // keep as private if only used here
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.loadBlogs();
  }

  // Fetch blogs from service
  loadBlogs(): void {
    this.blogService.getAll().subscribe({
      next: (data: Blog[]) => {
        this.blogs = data;
        console.log('Blogs loaded:', this.blogs);
      },
      error: (err) => {
        console.error('Error loading blogs:', err);
      }
    });
  }

  // Delete a blog
  deleteBlog(blog: Blog): void {
    if (!blog._id) {
      console.error('Cannot delete blog: _id is missing');
      return;
    }

    this.blogService.delete(blog._id).subscribe({
      next: () => {
        console.log('Blog deleted successfully!');
        // Remove the deleted blog from the array instead of reloading the page
        this.blogs = this.blogs.filter(b => b._id !== blog._id);
      },
      error: (err) => {
        console.error('Error deleting blog:', err);
      }
    });
  }
}
