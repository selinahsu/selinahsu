import React from 'react';

// Dynamically import all images in src/images
const images = import.meta.glob('../images/*', { eager: true, import: 'default' });

const Image = ({ filename, alt = '', className = '', style = {} }) => {
  if (!filename) return null;

  const entry = Object.entries(images).find(([path]) => path.endsWith(`/${filename}`) || path === filename);
  const src = entry ? entry[1] : filename;

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
    />
  );
};

export default Image;
