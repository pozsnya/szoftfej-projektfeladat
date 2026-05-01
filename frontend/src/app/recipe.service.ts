import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Recipe } from './recipe.model';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private readonly apiUrl = 'http://localhost:8000/api';

  constructor(private readonly http: HttpClient) {}

  getRecipes(ingredient = ''): Observable<Recipe[]> {
    const query = ingredient.trim();
    const url = query
      ? `${this.apiUrl}/recipes?ingredient=${encodeURIComponent(query)}`
      : `${this.apiUrl}/recipes`;

    return this.http.get<Recipe[]>(url);
  }

  getFavorites(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`${this.apiUrl}/favorites`);
  }

  addFavorite(recipeId: number): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/favorites`, { recipe_id: recipeId });
  }

  removeFavorite(recipeId: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/favorites/${recipeId}`);
  }
}
