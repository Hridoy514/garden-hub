import React from 'react';
import Banner from './../Pages/Banner';
import UpcomingEvents from '../Pages/UpcomingEvents';
import WhyJoin from '../Pages/WhyJoin';
import ExploreGardeners from '../Pages/ExploreGardeners';
import TrendingTips from '../Pages/TrendingTips';

const Home = () => {
    return (
      <div>
        <div className='space-y-20'>
          <Banner></Banner>
          <WhyJoin></WhyJoin>
          <ExploreGardeners></ExploreGardeners>
          <UpcomingEvents></UpcomingEvents>
          <TrendingTips></TrendingTips>
        </div>
      </div>
    );
};

export default Home;