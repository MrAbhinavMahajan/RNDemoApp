/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

test('adds a todo to the list', async () => {
  jest.useFakeTimers();

  try {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<App />);
    });

    const input = renderer!.root.findByProps({ testID: 'todo-input' });
    await ReactTestRenderer.act(() => {
      input.props.onChangeText('Buy milk');
    });

    const addButton = renderer!.root.findByProps({ testID: 'todo-add' });
    await ReactTestRenderer.act(() => {
      addButton.props.onPress();
    });
    await ReactTestRenderer.act(() => {
      jest.runOnlyPendingTimers();
    });

    expect(renderer!.root.findByProps({ children: 'Buy milk' })).toBeTruthy();
  } finally {
    jest.useRealTimers();
  }
});
