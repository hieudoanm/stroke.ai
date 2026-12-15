import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from '../Footer';

const props = {
  name: 'stroke.model',
  tagline: 'stroke-aware fMRI representation learning',
  githubUrl: 'https://github.com/hieudoanm/stroke.model',
};

describe('Footer', () => {
  it('renders the copyright line with the current year and name', () => {
    render(<Footer {...props} />);
    expect(
      screen.getByText(`© ${new Date().getFullYear()} stroke.model`, {
        exact: false,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(props.tagline)).toBeInTheDocument();
  });

  it('renders GitHub and README links targeting the repo', () => {
    render(<Footer {...props} />);
    const github = screen.getByRole('link', { name: /GitHub/ });
    expect(github).toHaveAttribute('href', props.githubUrl);
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');

    const readme = screen.getByRole('link', { name: 'README' });
    expect(readme).toHaveAttribute('href', `${props.githubUrl}#readme`);
  });

  it('exposes a labelled nav landmark', () => {
    render(<Footer {...props} />);
    expect(
      screen.getByRole('navigation', { name: 'Footer' })
    ).toBeInTheDocument();
  });
});
