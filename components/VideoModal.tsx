'use client';

import { useState, useEffect } from 'react';
import { X, Play } from 'lucide-react';
import { fetchMovieVideos, Video } from '@/lib/tmdb';

interface VideoModalProps {
  movieId: number;
  movieTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoModal({
  movieId,
  movieTitle,
  isOpen,
  onClose,
}: VideoModalProps) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const loadVideos = async () => {
      setLoading(true);
      setError(null);
      try {
        const movieVideos = await fetchMovieVideos(movieId);
        setVideos(movieVideos);
        if (movieVideos.length > 0) {
          setSelectedVideo(movieVideos[0]);
        }
      } catch (err) {
        setError('Failed to load videos');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, [isOpen, movieId]);

  if (!isOpen) return null;

  const trailers = videos.filter((v) => v.type === 'Trailer');
  const teasers = videos.filter((v) => v.type === 'Teaser');
  const clips = videos.filter((v) => !['Trailer', 'Teaser'].includes(v.type));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-50 w-full max-w-4xl mx-4 bg-black rounded-lg border border-gray-700 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-700 bg-black/95">
          <h2 className="text-2xl font-bold text-white">{movieTitle}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-800 transition-colors"
            aria-label="Close video modal"
          >
            <X className="w-6 h-6 text-white" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600" />
            </div>
          ) : error ? (
            <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 text-red-200">
              {error}
            </div>
          ) : videos.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              No videos available for this movie
            </div>
          ) : (
            <>
              {selectedVideo && (
                <div className="mb-8">
                  <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${selectedVideo.key}?autoplay=1`}
                      title={selectedVideo.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {selectedVideo.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{selectedVideo.type}</p>
                </div>
              )}

              <div className="space-y-6">
                {trailers.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Trailers</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {trailers.map((video) => (
                        <button
                          key={video.id}
                          onClick={() => setSelectedVideo(video)}
                          className={`group relative aspect-video rounded-lg overflow-hidden transition-all hover:scale-105 border-2 ${
                            selectedVideo?.id === video.id
                              ? 'border-red-600'
                              : 'border-gray-700'
                          }`}
                        >
                          <img
                            src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                            alt={video.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                            <Play className="w-8 h-8 text-white" aria-hidden="true" />
                          </div>
                          <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black p-2 text-white text-xs line-clamp-2">
                            {video.name}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {teasers.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Teasers</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {teasers.map((video) => (
                        <button
                          key={video.id}
                          onClick={() => setSelectedVideo(video)}
                          className={`group relative aspect-video rounded-lg overflow-hidden transition-all hover:scale-105 border-2 ${
                            selectedVideo?.id === video.id
                              ? 'border-red-600'
                              : 'border-gray-700'
                          }`}
                        >
                          <img
                            src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                            alt={video.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                            <Play className="w-8 h-8 text-white" aria-hidden="true" />
                          </div>
                          <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black p-2 text-white text-xs line-clamp-2">
                            {video.name}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {clips.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Clips</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {clips.map((video) => (
                        <button
                          key={video.id}
                          onClick={() => setSelectedVideo(video)}
                          className={`group relative aspect-video rounded-lg overflow-hidden transition-all hover:scale-105 border-2 ${
                            selectedVideo?.id === video.id
                              ? 'border-red-600'
                              : 'border-gray-700'
                          }`}
                        >
                          <img
                            src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                            alt={video.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                            <Play className="w-8 h-8 text-white" aria-hidden="true" />
                          </div>
                          <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black p-2 text-white text-xs line-clamp-2">
                            {video.name}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
