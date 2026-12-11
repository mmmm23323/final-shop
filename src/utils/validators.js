export const validateCheckoutForm = (data) => {
  const errors = {};
  
  if (!data.fullName.trim()) errors.fullName = 'Введите ФИО';
  
  if (!data.email.trim()) {
    errors.email = 'Введите email';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Некорректный email';
  }
  
  if (!data.phone.trim()) errors.phone = 'Введите телефон';
  else if (data.phone.replace(/\D/g, '').length !== 11) errors.phone = 'Введите 11 цифр';
  
  if (!data.address.trim()) errors.address = 'Введите адрес';
  
  if (data.comment.length > 200) errors.comment = 'Максимум 200 символов';

  return errors;
};