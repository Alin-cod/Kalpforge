import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Collections from '../pages/Collections';
import CollectionDetail from '../pages/CollectionDetail';
import Community from '../pages/Community';
import Contact from '../pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '',
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'collections',
        element: <Collections />,
      },
      {
        path: 'collections/:slug',
        element: <CollectionDetail />,
      },
      {
        path: 'community',
        element: <Community />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
    ],
  },
]);
