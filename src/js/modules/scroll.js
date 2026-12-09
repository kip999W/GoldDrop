export const initSmoothScroll = () => {
  const anchors = document.querySelectorAll('a[href*="#"]');
  anchors.forEach(anchor => {
    anchor.addEventListener('click', event => {
      const href = anchor.getAttribute('href');
      if (!href.startsWith('#') && !href.startsWith('/#')) 
        return;

      const blockId = href.split('#')[1];
      const target = blockId && document.getElementById(blockId);
      
      if (!target)
        return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      history.pushState(null, null, `#${blockId}`);
    });
  });
};