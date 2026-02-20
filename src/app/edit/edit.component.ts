import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BlogService } from '../blog.service';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  selector: 'app-edit',
  standalone: true,
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent implements OnInit {
  form: FormGroup;
  blogId = '';
  isLoading = true;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      body: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.blogId = this.route.snapshot.params['id'];
    this.blogService.find(this.blogId).subscribe({
      next: (blog) => {
        this.form.patchValue({ title: blog.title, body: blog.body });
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'We could not load this post for editing.';
        this.isLoading = false;
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.blogService.update(this.blogId, this.form.value).subscribe({
      next: () => this.router.navigateByUrl('/list'),
      error: () => {
        this.errorMessage = 'Update failed. Please try again.';
      }
    });
  }

  get f() {
    return this.form.controls;
  }
}
