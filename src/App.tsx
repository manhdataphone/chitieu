/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TransactionProvider } from './context/TransactionContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { TransactionList } from './components/TransactionList';

export default function App() {
  return (
    <TransactionProvider>
      <Layout>
        <Dashboard />
        <TransactionList />
      </Layout>
    </TransactionProvider>
  );
}
