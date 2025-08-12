import  { useEffect, useState } from 'react'

import { Link } from 'react-router-dom';
import { todayText } from '../../data/today';


    const Today = () => {
        const [loading, setLoading] = useState(true);

            useEffect(() => {
                setTimeout(() => {
                setLoading(false);
                }, 300);
            }, []);
            
        const todayClass = loading ? 'isLoading' : 'isLoaded';
        
    return (
        <section id='today' className={todayClass}>
        <div className='today__inner'>
            <div className='today__thumb play__icon'>
                <Link to={todayText[0].page}>
            <img src={todayText[0].img} alt={todayText[0].title} />
            </Link>
            </div>
            <div className='today__text'>
                <span className='today'>today!</span>

                <h3 className='title'>
                    <Link to={todayText[0].page}>
                    {todayText[0].title}</Link></h3>
                <p className='desc'>{todayText[0].desc}</p>
                <div className='info'>
                    <span className='author'>
                        <Link to={`/channel/${todayText[0].channelId}`}></Link>
                        {todayText[0].author}

                    </span>
                    <span className='date'>{todayText[0].date}</span>
                </div>
            </div>
        </div>
        </section>
    )
    }

    export default Today