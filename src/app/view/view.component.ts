import { Component, OnInit } from '@angular/core';
import { BlogService } from '../blog.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule,} from '@angular/router';
import { Blog } from '../blog';
@Component({
 selector: 'app-view',
standalone: true,
 templateUrl: './view.component.html',
 styleUrls: ['./view.component.scss']
})
export class ViewComponent implements OnInit {
id!: string;
blog!: Blog;

 constructor(
 public blogService: BlogService,
 private route: ActivatedRoute,
 private router: Router
 ) { }

 ngOnInit(): void {
 this.id = this.route.snapshot.params['id'];
  this.blogService.find(this.id).subscribe((data: Blog)=>{
 this.blog = data;
 });
 }
}