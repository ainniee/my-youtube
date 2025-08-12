import React, { useState, useEffect } from 'react';
import Main from '../components/section/Main';
import VideoCard from '../components/video/VideoCard';
import { musicText } from '../data/music';

const Music = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const musicClass = loading ? 'isLoading' : 'isLoaded';

  return (
    <Main>
      <section id="musicPage" className={musicClass}>
        <h2>😊 추천 음악 페이지입니다.</h2>
        <div className="video__inner">
          <VideoCard videos={musicText} />
        </div>
      </section>
    </Main>
  );
};

export default Music;
