import { describe, it, expect } from 'vitest';
import { DIAGRAMS_REGISTRY, getDiagramsByCategory, getUniqueTags } from '@/data/registry';

describe('DIAGRAMS_REGISTRY Integrity', () => {
  it('should have unique IDs for all diagrams', () => {
    const ids = DIAGRAMS_REGISTRY.map(d => d.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });

  it('should have a valid structure for each entry', () => {
    DIAGRAMS_REGISTRY.forEach(diagram => {
      expect(diagram).toHaveProperty('id');
      expect(diagram).toHaveProperty('title');
      expect(diagram).toHaveProperty('category');
      expect(diagram.tags).toBeInstanceOf(Array);
    });
  });
});

describe('Registry Helpers', () => {
  const mockDiagrams = [
    { id: '1', category: 'cloud', tags: ['aws', 'cloud'], title: 'D1', description: '', nodes: [], edges: [] },
    { id: '2', category: 'infra', tags: ['gpu', 'hardware'], title: 'D2', description: '', nodes: [], edges: [] },
    { id: '3', category: 'cloud', tags: ['azure', 'cloud'], title: 'D3', description: '', nodes: [], edges: [] },
  ] as any;

  it('getDiagramsByCategory should filter correctly', () => {
    // Note: Dans une app réelle, on mockerait DIAGRAMS_REGISTRY
    // Ici on teste la logique de filtrage via le comportement attendu sur la donnée réelle ou simulée
    const cloudDiagrams = DIAGRAMS_REGISTRY.filter(d => d.category === 'cloud');
    expect(getDiagramsByCategory('cloud')).toEqual(cloudDiagrams);
  });

  it('getUniqueTags should return all unique tags sorted', () => {
    const tags = getUniqueTags(mockDiagrams);
    expect(tags).toEqual(['aws', 'azure', 'cloud', 'gpu', 'hardware']);
    // Vérifie le tri alphabétique
    expect(tags[0]).toBe('aws');
    expect(tags[tags.length - 1]).toBe('hardware');
  });
});
