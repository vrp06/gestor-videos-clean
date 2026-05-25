export const getYoutubeVideoId = (url) => {

  if (!url) return null;

  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com.*v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
  ];

  for (let p of patterns) {
    const match = url.match(p);
    if (match) return match[1];
  }

  return null;
};

export const getYoutubeThumbnail = (url) => {

  const id = getYoutubeVideoId(url);

  if (!id) {
    return 'https://via.placeholder.com/300x200?text=No+Thumbnail';
  }

  return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
};