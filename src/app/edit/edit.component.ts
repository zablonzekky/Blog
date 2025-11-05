import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule, } from '@angular/forms';
import { RouterModule, } from '@angular/router';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterModule], 
  selector: 'app-edit',
  standalone: true,
  templateUrl: './edit.component.html'
})
export class EditComponent implements OnInit {
  form: FormGroup;
  // blogId: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      body: ['', Validators.required]
    });
  }

  ngOnInit() {
    // this.blogId = this.route.snapshot.params['id'];
    // Load blog data here
  }

  submit() {
    if (this.form.valid) {
      // Submit logic here
    }
  }

  // Add getter for form controls
  get f() {
    return this.form.controls;
  }
}