import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Pokemon {
  name: string;
  height?: number;
  weight?: number;
  sprites?: {
    front_default: string;
  };
  types?: Array<{
    type: {
      name: string;
    }
  }>;
  abilities?: Array<{
    ability: {
      name: string;
    }
  }>;
  url?: string;
}

interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

@Component({
  selector: 'app-pokemon-api',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './pokemon-api.html',
  styleUrl: './pokemon-api.scss'
})
export class PokemonApiComponent implements OnInit {
  pokemonName: string = '';
  pokemon: Pokemon | null = null;
  pokemonList: Pokemon[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadPokemonList();
  }

  loadPokemonList() {
    this.loading = true;
    this.http.get<PokemonListResponse>('https://pokeapi.co/api/v2/pokemon?limit=20')
      .subscribe({
        next: (response) => {
          this.pokemonList = response.results;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error al cargar la lista de Pokemon.';
          this.loading = false;
        }
      });
  }

  searchPokemon() {
    if (!this.pokemonName.trim()) {
      this.error = 'Por favor ingresa el nombre de un Pokemon';
      return;
    }

    this.loading = true;
    this.error = null;
    this.pokemon = null;
    
    this.http.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${this.pokemonName.toLowerCase()}`)
      .subscribe({
        next: (data) => {
          this.pokemon = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Pokemon no encontrado. Intenta con otro nombre.';
          this.pokemon = null;
          this.loading = false;
        }
      });
  }

  loadPokemonDetails(name: string) {
    this.loading = true;
    this.error = null;
    this.pokemon = null;
    
    this.http.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .subscribe({
        next: (data) => {
          this.pokemon = data;
          this.pokemonName = name;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error al cargar los detalles del Pokemon.';
          this.loading = false;
        }
      });
  }
}
