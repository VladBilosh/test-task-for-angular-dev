import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface GitHubProject {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
}

@Injectable({
  providedIn: 'root',
})
export class GithubService {
  private apiUrl = 'https://api.github.com';

  constructor(private httpClient: HttpClient) {}

  getUserRepositories(username: string): Observable<GitHubProject[]> {
    return this.httpClient.get<GitHubProject[]>(`${this.apiUrl}/users/${username}/repos`).pipe(
      map((repos: GitHubProject[]) => repos),
      catchError((error) => {
        throw error;
      })
    );
  }
}

