import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { log } from 'console';
import { CategoryService } from '../service/category.service';

@Component({
  selector: 'app-category',
  imports: [FormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
  standalone : true
})
export class CategoryComponent {

  constructor(private categoryService: CategoryService) { }

  onSubmit(f: NgForm) {
    this.categoryService.saveCategory(f.value);
    
  }
}
