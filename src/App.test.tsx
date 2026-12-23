// SPDX-License-Identifier: MIT
// From Create React App. Copyright (c) 2013 to present, Facebook, Inc. Licence: see LICENSES/MIT.txt

import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  const { getByText } = render(<App />);
  const linkElement = getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
