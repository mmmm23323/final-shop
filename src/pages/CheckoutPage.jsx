import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { validateCheckoutForm } from '../utils/validators';
import styles from './CheckoutPage.module.css';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', address: '', comment: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);

  const errors = validateCheckoutForm(form);
  const showError = (field) => (touched[field] || submitted) && errors[field];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched(prev => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) {
      setSuccess(true);
      clearCart();
    }
  };

  if (success) {
    return <div className={styles.success}><h2>Заказ успешно оформлен!</h2><p>Мы свяжемся с вами.</p></div>;
  }

  if (cart.length === 0) {
    return <div style={{textAlign: 'center', padding: '3rem'}}>Корзина пуста. Добавьте товары для оформления.</div>;
  }

  return (
    <div className={styles.checkout}>
      <h1>Оформление заказа</h1>
      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <div className={styles.field}>
          <label>ФИО</label>
          <input
            name="fullName" value={form.fullName} onChange={handleChange} onBlur={handleBlur}
            aria-invalid={!!showError('fullName')}
            aria-describedby={showError('fullName') ? 'err-fullName' : undefined}
          />
          {showError('fullName') && <span id="err-fullName" role="alert" className={styles.error}>{errors.fullName}</span>}
        </div>

        <div className={styles.field}>
          <label>Email</label>
          <input
            name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur}
            aria-invalid={!!showError('email')}
            aria-describedby={showError('email') ? 'err-email' : undefined}
          />
          {showError('email') && <span id="err-email" role="alert" className={styles.error}>{errors.email}</span>}
        </div>

        <div className={styles.field}>
          <label>Телефон</label>
          <input
            name="phone" type="tel" value={form.phone} onChange={handleChange} onBlur={handleBlur}
            aria-invalid={!!showError('phone')}
            aria-describedby={showError('phone') ? 'err-phone' : undefined}
          />
          {showError('phone') && <span id="err-phone" role="alert" className={styles.error}>{errors.phone}</span>}
        </div>

        <div className={styles.field}>
          <label>Адрес доставки</label>
          <input
            name="address" value={form.address} onChange={handleChange} onBlur={handleBlur}
            aria-invalid={!!showError('address')}
            aria-describedby={showError('address') ? 'err-address' : undefined}
          />
          {showError('address') && <span id="err-address" role="alert" className={styles.error}>{errors.address}</span>}
        </div>

        <div className={styles.field}>
          <label>Комментарий</label>
          <textarea
            name="comment" value={form.comment} onChange={handleChange} onBlur={handleBlur}
            maxLength="220" rows="3"
            aria-invalid={!!showError('comment')}
            aria-describedby={showError('comment') ? 'err-comment' : 'comment-counter'}
          />
          <div className={styles.counter} id="comment-counter">
            {form.comment.length} / 200
          </div>
          {showError('comment') && <span id="err-comment" role="alert" className={styles.error}>{errors.comment}</span>}
        </div>

        <button type="submit" className={styles.submitBtn}>Подтвердить заказ</button>
      </form>
    </div>
  );
}