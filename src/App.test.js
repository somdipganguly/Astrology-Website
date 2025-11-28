import { render, screen } from '@testing-library/react';
import App from './App';

test('renders astro guru title', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Astro Guru Goutam Chakraborty/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
