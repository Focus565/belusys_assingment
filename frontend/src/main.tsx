
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloProvider } from '@apollo/client/react';
import { ConfigProvider } from 'antd';

import App from './App';
import { apolloClient } from './apollo';

import 'antd/dist/reset.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={apolloClient}>
      <ConfigProvider>
        <App />
      </ConfigProvider>
    </ApolloProvider>
  </React.StrictMode>,
);
