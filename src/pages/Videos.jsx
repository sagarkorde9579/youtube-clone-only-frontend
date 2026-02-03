import React from "react";

// Sample data for videos
const videos = [
  {
    id: 1,
    title: "React Tutorial for Beginners",
    channel: "Code Academy",
    views: "120K views",
    time: "1 day ago",
    thumbnail: "https://i.ytimg.com/vi/-4jokJpvFwc/maxresdefault.jpg",
  },
  {
    id: 2,
    title: "Music plalist 30 minutes",
    channel: "Music production",
    views: "95K views",
    time: "1 day ago",
    thumbnail: "https://i.ytimg.com/vi/tSsNYRUIrlk/maxresdefault.jpg",
  },
  {
    id: 3,
    title: "How to play cover drive like king",
    channel: "Cricket kida",
    views: "75K views",
    time: "1 day ago",
    thumbnail: "https://i.ytimg.com/vi/-X5esxhoSuM/maxresdefault.jpg",
  },
  {
    id: 4,
    title: "Cid episode number 1163",
    channel: "Sony Liv",
    views: "150K views",
    time: "1 day ago",
    thumbnail: "https://i.ytimg.com/vi/b0UkPbm32ZI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB_tPkv4EJKjQTco_fxHuuXyWOH7g",
  },
   {
    id: 5,
    title: "Carry minati roast",
    channel: "carry minati",
    views: "1M views",
    time: "2 days ago",
    thumbnail: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5400a6145268095.629b2aad17542.jpg",
  },
  {
    id: 6,
    title: "Horror movies top",
    channel: "Fily Dunia",
    views: "200K views",
    time: "3 days ago",
    thumbnail: "https://i.pinimg.com/736x/b7/a5/3b/b7a53b2fe0011bd59d2d7b08079b364d.jpg",
  },
  {
    id: 7,
    title: "Ultimate Football Highlights",
    channel: "Sports Mania",
    views: "110K views",
    time: "1 day ago",
    thumbnail: "https://via.placeholder.com/320x180.png?text=Video+7",
  },
  {
    id: 8,
    title: "Beginner Guitar Lesson",
    channel: "Music Academy",
    views: "50K views",
    time: "5 hours ago",
    thumbnail: "https://via.placeholder.com/320x180.png?text=Video+8",
  },
];

export const Video = () => {
  return (
    <div className="container mt-3">
      <div className="row">
        {videos.map((video) => (
          <div key={video.id} className="col-md-3 col-sm-6 mb-4">
            <div className="card bg-dark text-white">
              <img
                src={video.thumbnail}
                className="card-img-top"
                alt={video.title}
              />
             <div className="card-body p-2">
  <h6 className="card-title mb-1">{video.title}</h6>
  <p className="mb-0 text-white-50" style={{ fontSize: "0.8rem" }}>
    {video.channel}
  </p>
  <p className="mb-0 text-white-50" style={{ fontSize: "0.8rem" }}>
    {video.views} • {video.time}
  </p>
</div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
