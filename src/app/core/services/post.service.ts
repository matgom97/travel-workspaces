import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Post } from '../models/post.model';
import { Comment } from '../models/comment.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private readonly http =
    inject(HttpClient);

  private readonly apiUrl =
    'https://jsonplaceholder.typicode.com';

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(
      `${this.apiUrl}/posts`
    );
  }

  getPost(id: number): Observable<Post> {
    return this.http.get<Post>(
      `${this.apiUrl}/posts/${id}`
    );
  }

  getComments(
    postId: number
  ): Observable<Comment[]> {

    return this.http.get<Comment[]>(
      `${this.apiUrl}/posts/${postId}/comments`
    );
  }
}