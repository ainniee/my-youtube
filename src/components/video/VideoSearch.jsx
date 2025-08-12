import React from 'react'
import { Link } from 'react-router-dom'

    const VideoSearch = ({ videos }) => {
    return (
        <>
        {
            videos.map((video, key) => (
            <div className='video' key={key}>
                <div className='video__thumb play__icon' style={{backgroundImage:`url(${video.snippet.thumbnails?.high?.url || 'default-image-url.jpg'})`}}>
                <Link to={`/video/${video.id.videoId}`}>
                    {/* 썸네일 이미지나 내용 삽입 */}
                    {/* <img src={video.snippet.thumbnails.medium.url} alt={video.snippet.title} /> */}
                </Link>
                </div>
                <div className='video__info'>
                    <div className="title">
                        <Link to ={`/video/${video.id.videoId}`}>{video.snippet.title}</Link>
                    </div>
                
                <div className="info">
                    <span className="author">
                        <Link to={`/chanel/${video.id.videoId}`}>{video.snippet.channelTitle}</Link>
                    </span>
                </div>
            </div>
            </div>
            ))
        }
        </>
    )
    }

    export default VideoSearch
