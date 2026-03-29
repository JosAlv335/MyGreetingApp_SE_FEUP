import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';

describe('Greeting App Acceptance Test', () => {
  test('displays the correct name greeting', () => {
    const { getByText } = render(<App />);
    expect(getByText(/Hi! my name is Josué/i)).toBeTruthy();
  });
});