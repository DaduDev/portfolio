import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders flagship systems, past projects, profile image, and credentials', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /Shaik Dadapeer/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /GitHub Activity/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Agent-Gate/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /PitWallAI/i })).toBeInTheDocument();

  // Past projects preserved
  expect(screen.getByRole('heading', { name: /TechTicket/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /CarAuctionApp/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /MedPro/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Feed-Back App/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Interactive Quiz Engine/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /TaskFlow Organizer/i })).toBeInTheDocument();

  // Profile picture updated
  const avatar = screen.getByAltText(/Shaik Dadapeer/i);
  expect(avatar).toHaveAttribute('src', '/Screenshot%20(18).png');

  expect(screen.getByText(/Claude Certified Architect/i)).toBeInTheDocument();
});
