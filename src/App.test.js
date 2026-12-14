// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockHashKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockHashKit/i);
    expect(titleElement).toBeInTheDocument();
});
