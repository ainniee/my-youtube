import React, { useState, useEffect } from 'react';
import Main from '../components/section/Main';
import VideoCard from '../components/video/VideoCard';
import { AnimeText } from '../data/anime'; 

const Anime = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const animeClass = loading ? 'isLoading' : 'isLoaded';

  return (
    <Main>
      <section id="animePage" className={animeClass}>
        <h2>🧡 추천 애니메이션 페이지입니다.</h2>
        <div className="video__inner">
          <VideoCard videos={AnimeText} />
        </div>
      </section>
    </Main>
  );

};

export default Anime;
