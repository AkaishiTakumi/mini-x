import { createBrowserRouter } from 'react-router';
import App from './App';
import MainContent from './MainContent';
import SearchMain from './SearchMain';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <MainContent />,
      },
      {
        path: '/search',
        element: <SearchMain />,
      },
    ],
  },
]);
