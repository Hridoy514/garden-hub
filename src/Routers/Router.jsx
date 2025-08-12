import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Pages/Root';
import NotFound from '../Components/NotFound';
import Home from '../Components/Home';
import Banner from './../Pages/Banner';
import ExploreGardeners from '../Pages/ExploreGardeners';
import WhyJoin from './../Pages/WhyJoin';
import UpcomingEvents from './../Pages/UpcomingEvents';
import FeaturedGardeners from './../Pages/FeaturedGardeners';
import TrendingTips from './../Pages/TrendingTips';
import Login from './../Pages/Login';
import Register from './../Pages/Register';
import ShareTipForm from './../Pages/ShareTipForm';
import PrivateRoute from './PrivateRoute';
import BrowseTips from '../Pages/BrowseTips';
import TipDetails from './../Pages/TipDetails';
import MyTips from './../Pages/MyTips';
import UpdateTip from './../Pages/UpdateTip';

export const Router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <NotFound></NotFound>,
    children: [
      {
        index: true,
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/featured-gardeners",
        element: <FeaturedGardeners />,
      },
      {
        path: "/explore-gardeners",
        element: <ExploreGardeners />,
      },
      {
        path: "/why-join",
        element: <WhyJoin />,
      },
      {
        path: "/upcoming",
        element: <UpcomingEvents />,
      },
      {
        path: "/browse-tips",
        element: <BrowseTips />,
      },
      {
        path: "/trending-tips",
        element: <TrendingTips />,
      },
      {
        path: "/add-tips",
        element: (
          <PrivateRoute>
            <ShareTipForm />
          </PrivateRoute>
        ),
      },
      {
        path: "/tips/:id",
        element: (
          <PrivateRoute>
            <TipDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-tips",
        element: (
          <PrivateRoute>
            <MyTips />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-tip/:id",
        element: (
          <PrivateRoute>
            <UpdateTip />
          </PrivateRoute>
        ),
      },
    ],
  },
]);