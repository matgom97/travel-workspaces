import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Post } from '../../../core/models/post.model';
import { PostService } from '../../../core/services/post.service';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-list.html',
  styleUrl: './post-list.scss'
})
export class PostList implements OnInit {

  private readonly postService =
    inject(PostService);

  posts: Post[] = [];

  ngOnInit(): void {


    console.log('PostList iniciado');

    this.postService
      .getPosts()
      .subscribe({
        next: (posts) => {

          console.log('Posts recibidos', posts);


          this.posts =
            posts.slice(0, 10);
          console.log('Cantidad:', this.posts.length);

          console.log(this.posts);
          
          
        },
        error: (error) => {
          console.error(error);
        }
      });
  }
}