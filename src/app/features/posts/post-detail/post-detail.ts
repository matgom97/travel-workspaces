import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Post } from '../../../core/models/post.model';
import { Comment } from '../../../core/models/comment.model';

import { PostService } from '../../../core/services/post.service';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.scss'
})
export class PostDetail implements OnInit {

  private readonly postService =
    inject(PostService);

  post: Post | null = null;

  comments: Comment[] = [];

  ngOnInit(): void {

    // Temporalmente usamos el Post 1

    this.loadPost(1);

  }

  private loadPost(id: number): void {

    this.postService
      .getPost(id)
      .subscribe({
        next: (post) => {

          this.post = post;

        },
        error: (error) => {
          console.error(error);
        }
      });

    this.postService
      .getComments(id)
      .subscribe({
        next: (comments) => {

          this.comments = comments;

        },
        error: (error) => {
          console.error(error);
        }
      });
  }
}