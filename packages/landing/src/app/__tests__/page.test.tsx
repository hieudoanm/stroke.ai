import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '../page';

describe('Home page', () => {
  it('renders the hero with pipeline stats', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'OpenNeuro fMRI infrastructure for a validated stroke foundation model.',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('960')).toBeInTheDocument();
    expect(screen.getByText('44k')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(
      screen.getByText('Public fMRI in. Validated model out.')
    ).toBeInTheDocument();
  });

  it('renders all six pipeline stages in order', () => {
    render(<Home />);
    const titles = [
      'Catalogue',
      'Produce',
      'Target',
      'Tensorize',
      'Pretrain',
      'Validate',
    ];
    for (const title of titles) {
      expect(screen.getAllByText(title).length).toBeGreaterThanOrEqual(1);
    }
  });

  it('renders the pipeline section heading and description', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        name: 'One controlled path from public fMRI to validated stroke adaptations',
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
    expect(
      screen.getAllByText('self-hosted GPU runner').length
    ).toBeGreaterThan(0);
    expect(screen.getAllByText('DRY_RUN=').length).toBeGreaterThan(0);
    expect(screen.getAllByText('TRAIN_MODE=').length).toBeGreaterThan(0);
  });

  it('renders features and the closing CTA', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        name: 'Built for corpus-scale discipline and clinical caution',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Move from a smoke dataset to a controlled production pilot',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Open source repository' })
    ).toHaveAttribute('href', 'https://github.com/hieudoanm/stroke.fm');
  });

  it('renders model and download sections', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        name: 'A masked autoencoder over space-time fMRI patches',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Download the model artifacts honestly',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Pretrained checkpoint')).toBeInTheDocument();
    expect(
      screen.getByText('First validated release pending')
    ).toBeInTheDocument();
  });
});
