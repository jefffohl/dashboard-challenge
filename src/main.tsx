import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import Layout from './components/Layout';
import ListView from './views/ListView';
import DetailView from './views/DetailView';
import ComparisonView from './views/ComparisonView';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <ListView /> },
      { path: 'bills/:billId', element: <DetailView /> },
      { path: 'bills/:billId/compare', element: <ComparisonView /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
