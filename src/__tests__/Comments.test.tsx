import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DiscussionThread from '@/components/DiscussionThread';

describe('DiscussionThread (Comments Isolation)', () => {
  it('should only show comments for the active diagram', () => {
    // On rend le composant pour le diagramme 'cloud'
    const { rerender } = render(
      <DiscussionThread diagramId="cloud-providers-matrix" diagramTitle="Cloud Matrix" />
    );

    // Vérifie qu'on voit les commentaires de seed pour le cloud
    // (Basé sur le contenu connu de SEED_COMMENTS dans DiscussionThread.tsx)
    expect(screen.getByText(/GCP propose Pub\/Sub/)).toBeInTheDocument();

    // On change pour un diagramme sans commentaires (doit afficher le message vide ou seed par défaut)
    rerender(<DiscussionThread diagramId="empty-diagram" diagramTitle="Empty" />);
    
    // Le commentaire du cloud ne doit plus être là
    expect(screen.queryByText(/GCP propose Pub\/Sub/)).not.toBeInTheDocument();
    // Doit afficher le message d'invitation par défaut
    expect(screen.getByText(/Soyez le premier à commenter/)).toBeInTheDocument();
  });

  it('correctly associates a new comment with the active diagramId', async () => {
    render(<DiscussionThread diagramId="test-id" diagramTitle="Test Title" />);
    
    // Remplit le formulaire
    const nameInput = screen.getByPlaceholderText(/Votre nom/);
    const contentInput = screen.getByPlaceholderText(/Votre question technique/);
    const submitButton = screen.getByText(/Publier le commentaire/);

    fireEvent.change(nameInput, { target: { value: 'Test User' } });
    fireEvent.change(contentInput, { target: { value: 'Mon commentaire isolé' } });
    fireEvent.click(submitButton);

    // Le commentaire doit apparaître
    expect(screen.getByText('Mon commentaire isolé')).toBeInTheDocument();
  });
});
