import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Sidebar from '@/components/Sidebar';

describe('Sidebar Component', () => {
  const mockSetCurrentTab = vi.fn();

  it('renders all navigation items', () => {
    render(<Sidebar currentTab="cloud" setCurrentTab={mockSetCurrentTab} />);
    
    // Vérifie la présence des libellés principaux
    expect(screen.getByText('Cloud Providers Matrix')).toBeInTheDocument();
    expect(screen.getByText('AI Infrastructure & Hardware')).toBeInTheDocument();
    expect(screen.getByText('Community REX & Ideas')).toBeInTheDocument();
  });

  it('calls setCurrentTab with correct ID when an item is clicked', () => {
    render(<Sidebar currentTab="cloud" setCurrentTab={mockSetCurrentTab} />);
    
    // Clique sur l'onglet "Agents"
    const agentsTab = screen.getByText('Enterprise AI Agents').closest('button');
    if (agentsTab) fireEvent.click(agentsTab);
    
    expect(mockSetCurrentTab).toHaveBeenCalledWith('agents');
  });

  it('applies active styles to the current tab', () => {
    render(<Sidebar currentTab="infra" setCurrentTab={mockSetCurrentTab} />);
    
    // L'onglet infra doit avoir des classes spécifiques
    const infraTab = screen.getByText('AI Infrastructure & Hardware').closest('button');
    expect(infraTab).toHaveClass('bg-indigo-600/20');
  });
});
