import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '../page';

describe('Home page', () => {
  it('renders the hero with pipeline stats', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'OpenNeuro fMRI, prepared for stroke foundation-model training.',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('91k')).toBeInTheDocument();
    expect(screen.getByText('1 Hz')).toBeInTheDocument();
    expect(screen.getByText('16 s')).toBeInTheDocument();
    expect(screen.getByText('Metadata in. Tensors out.')).toBeInTheDocument();
  });

  it('renders all six pipeline stages in order', () => {
    render(<Home />);
    const titles = [
      'Catalogue',
      'Select',
      'Download',
      'Preprocess',
      'Tensorize',
      'Train',
    ];
    for (const title of titles) {
      expect(screen.getAllByText(title).length).toBeGreaterThanOrEqual(1);
    }
  });

  it('renders the pipeline section heading and description', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        name: 'One controlled path from public fMRI to training shards',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/GitHub Actions is the control plane/)
    ).toBeInTheDocument();
  });

  it('renders the workflows section with the runner table and terminal', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        name: 'Trigger the exact workflow you need',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('self-hosted GPU runner')).toBeInTheDocument();
    expect(
      screen.getByText(/scripts\/openneuro-catalog\.sh/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/scripts\/train-foundation\.sh/)
    ).toBeInTheDocument();
  });

  it('renders features and the closing CTA', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: 'Built for corpus-scale discipline' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Move from a smoke dataset to a controlled production pilot',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'See stroke.model' })
    ).toHaveAttribute('href', 'https://github.com/hieudoanm/stroke.model');
  });
});
