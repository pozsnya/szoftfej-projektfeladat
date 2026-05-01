import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Recipe } from './recipe.model';
import { RecipeService } from './recipe.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  recipes: Recipe[] = [];
  favorites: Recipe[] = [];
  openRecipeId: number | null = null;
  searchText = '';
  showOnlyFavorites = false;
  loading = false;
  errorMessage = '';

  constructor(private readonly recipeService: RecipeService) {}

  ngOnInit(): void {
    this.loadRecipes();
    this.loadFavorites();
  }

  get visibleRecipes(): Recipe[] {
    return this.showOnlyFavorites ? this.favorites : this.recipes;
  }

  loadRecipes(): void {
    this.loading = true;
    this.errorMessage = '';

    this.recipeService.getRecipes(this.searchText).subscribe({
      next: (recipes) => {
        this.recipes = recipes;
        this.openRecipeId = null;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Nem sikerült betölteni a recepteket.';
        this.loading = false;
      }
    });
  }

  loadFavorites(): void {
    this.recipeService.getFavorites().subscribe({
      next: (favorites) => {
        this.favorites = favorites;
      },
      error: () => {
        this.errorMessage = 'Nem sikerült betölteni a kedvenceket.';
      }
    });
  }

  toggleRecipe(recipeId: number): void {
    this.openRecipeId = this.openRecipeId === recipeId ? null : recipeId;
  }

  isFavorite(recipeId: number): boolean {
    return this.favorites.some((recipe) => recipe.id === recipeId);
  }

  toggleFavorite(recipe: Recipe, event?: MouseEvent): void {
    event?.stopPropagation();

    if (this.isFavorite(recipe.id)) {
      this.recipeService.removeFavorite(recipe.id).subscribe({
        next: () => this.loadFavorites(),
        error: () => this.errorMessage = 'Nem sikerült törölni a kedvencet.'
      });
      return;
    }

    this.recipeService.addFavorite(recipe.id).subscribe({
      next: () => this.loadFavorites(),
      error: () => this.errorMessage = 'Nem sikerült elmenteni a kedvencet.'
    });
  }
}
