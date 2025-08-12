import React from 'react';
import Main from '../components/section/Main';
import VideoCard from '../components/video/VideoCard';
import { todayText } from '../data/today';

const Today = () => {
  return (
    <Main>
      <section id="todayPage">
        <h2>❤️ 오늘의 추천 영상 페이지입니다.</h2>
        <div className="video__inner">
          <VideoCard videos={todayText} />
        </div>
      </section>
    </Main>
  );
};

export default Today;
