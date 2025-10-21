export function Gallery() {

  const galleryContainer = document.createElement('div');
  galleryContainer.classList.add('gallery');

  const logosContext = require.context('./assets/tech-logos-svg', false, /\.svg$/);


  const logos = logosContext.keys().map(logosContext);

  logos.forEach(src => {
    const img = document.createElement('img');
    img.src = src; 
    img.alt = 'Tech logo';
    img.style.width = '50px';
    img.style.margin = '10px';
    img.style.objectFit = 'contain';
    img.style.transition = 'transform 0.2s ease';

    img.addEventListener('mouseenter', () => img.style.transform = 'scale(1.1)');
    img.addEventListener('mouseleave', () => img.style.transform = 'scale(1)');

    galleryContainer.appendChild(img);
  });

  return galleryContainer;
}
