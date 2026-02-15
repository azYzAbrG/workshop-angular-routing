import { Component } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent {

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: "Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.",
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description: "Refonte complète de l'interface utilisateur pour une meilleure expérience utilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  favorites: Suggestion[] = [];

  searchTitle = '';
  searchCategory = '';

  // Event binding: click
  like(s: Suggestion) {
    s.nbLikes++;
  }

  addToFavorites(s: Suggestion) {
    const exists = this.favorites.some(f => f.id === s.id);
    if (!exists) this.favorites.push(s);
  }

  // filtrage (titre + category)
  get filteredSuggestions(): Suggestion[] {
    const t = this.searchTitle.trim().toLowerCase();
    const c = this.searchCategory.trim().toLowerCase();

    return this.suggestions.filter(s => {
      const okTitle = !t || s.title.toLowerCase().includes(t);
      const okCat = !c || s.category.toLowerCase().includes(c);
      return okTitle && okCat;
    });
  }

  // pour badge bootstrap
  badgeClass(status: string): string {
    switch (status) {
      case 'acceptee': return 'bg-success';
      case 'refusee': return 'bg-danger';
      case 'en_attente': return 'bg-warning text-dark';
      default: return 'bg-secondary';
    }
  }
}
