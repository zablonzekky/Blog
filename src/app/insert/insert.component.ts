import { Component, OnInit } from '@angular/core';
import { BlogService } from '../blog.service';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder,  } from '@angular/forms';
import { RouterModule, } from '@angular/router';
@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterModule], 
  selector: 'app-insert',
  standalone: true,
  templateUrl: './insert.component.html',
  styleUrls: ['./insert.component.scss']
})
export class InsertComponent implements OnInit {
  form!: FormGroup; // ✅ definite assignment assertion added

  constructor(
    public blogService: BlogService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      title: new FormControl('', [Validators.required]),
      body: new FormControl('', Validators.required)
    });
  }

  get f() {
    return this.form.controls;
  }

  submit(): void {
    if (this.form.invalid) {
      console.warn('Form is invalid!');
      return;
    }

    console.log(this.form.value);
    this.blogService.create(this.form.value).subscribe({
      next: (res) => {
        console.log('Blog created successfully!');
        this.router.navigateByUrl('/list');
      },
      error: (err) => console.error('Error creating blog:', err)
    });
  }
}
