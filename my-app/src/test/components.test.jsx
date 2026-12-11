import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FilterBar } from '../components/FilterBar';
import { BookForm } from '../components/BookForm';
import { EmptyState, ErrorState } from '../components/StatusState';

describe('component tests', () => {
  it('renders an empty state', () => {
    render(<EmptyState message="Бос каталог" />);
    expect(screen.getByText('Бос каталог')).toBeInTheDocument();
  });

  it('renders an accessible error state', () => {
    render(<ErrorState message="Қате" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Қате');
  });

  it('renders filter controls', () => {
    render(<FilterBar search="" genre="All" sort="title" genres={['All', 'Sci-Fi']} onSearch={() => {}} onGenre={() => {}} onSort={() => {}} />);
    expect(screen.getByPlaceholderText(/іздеу/i)).toBeInTheDocument();
    expect(screen.getByText('Sci-Fi')).toBeInTheDocument();
  });

  it('updates search text through typing', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<FilterBar search="" genre="All" sort="title" genres={['All']} onSearch={onSearch} onGenre={() => {}} onSort={() => {}} />);
    await user.type(screen.getByPlaceholderText(/іздеу/i), 'Dune');
    expect(onSearch).toHaveBeenCalled();
  });

  it('submits a valid book form', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<BookForm onSubmit={onSubmit} />);
    await user.type(screen.getByText('Кітап атауы *').nextElementSibling, 'Test Book');
    await user.type(screen.getByText('Авторы *').nextElementSibling, 'Test Author');
    await user.type(screen.getByText('Жанры *').nextElementSibling, 'Fiction');
    await user.click(screen.getByRole('button', { name: 'Кітап қосу' }));
    expect(onSubmit).toHaveBeenCalled();
  });
});
