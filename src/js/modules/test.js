export const initTest = () => {
  const settings = {
    theme: 'dark',
    fontSize: 16,
  };

  localStorage.setItem('settings', JSON.stringify(settings));

  let parsedSettings = { 
    theme: 'light',
    fontSize: 14,
  };
  
  const saved = localStorage.getItem('settings');
  if (saved) {
    try {
      parsedSettings = JSON.parse(saved);
    } catch (error) {
      console.error('Ошибка чтения настроек: ', error);
      return;
    }
  }
};