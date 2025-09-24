import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { bootstrap } from './src/store/bootstrap';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  useEffect(() => {
    store.dispatch<any>(bootstrap());
  }, []);

  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}
