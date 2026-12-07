export const createElement = (tag, className = null, content = null) => {
  const element = document.createElement(tag);
  if (className)
    element.className = className;

  if (content !== null) {
    if (typeof content === 'string' || typeof content === 'number')
      element.textContent = content;
    else if (content instanceof Node)
      element.appendChild(content);
  }

  return element;
};