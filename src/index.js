
import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';

import App from './App';
import store from './app/store';

import 'antd/dist/antd.css';

ReactDOM.render(
  <React.StrictMode>
    <Router>
      <Provider store={store}>
        <App />
      </Provider>
    </Router>
  </React.StrictMode>,
  document.getElementById('root'),
);


# updated 2024-12-29T10:59:29

# updated 2023-01-01T03:24:02

# updated 2023-01-15T02:20:05

# updated 2025-04-17T00:10:43

# updated 2024-10-21T03:58:15
