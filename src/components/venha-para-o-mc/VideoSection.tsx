import React from 'react';

const VideoSection: React.FC = () => {
  return (
    <section className="bg-white py-0 w-full flex justify-center">
      <div className="w-full px-0 lg:px-2">
        <div className="w-full aspect-video rounded-lg overflow-hidden shadow-lg" style={{ minHeight: '500px' }}>
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/fpApLPpHLDg?si=sWs8QDHn_MNKL0Jq"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{ display: 'block' }}
            className="w-full h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
