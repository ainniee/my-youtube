import React, { useEffect, useState } from 'react';
import { BookText } from '../../data/book';
import { Link } from 'react-router-dom';

const Book = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const bookClass = loading ? 'isLoading' : 'isLoaded';

  return (
    <section id="book" className={bookClass}>
      <h2>📚추천 도서를 소개합니다.</h2>
      <div className="video__inner">
        {bookText.map((video, key) => (
          <div className="video" key={key}>
            <div className="video__thumb play__icon">
              <Link to={`/video/${video.videoId}`}>
                <img src={video.img} alt={video.title} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Book;
