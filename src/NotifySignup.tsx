import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Bell, Check } from 'lucide-react';
import { supabase } from '@/supabaseClient';

type SignupStatus = 'idle' | 'sending' | 'done' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NotifySignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SignupStatus>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setMessage('');

    const { error } = await supabase.from('tour_signups').insert({ email: trimmedEmail });

    if (error) {
      if (error.code === '23505') {
        setStatus('done');
        setMessage("You're already on the list — we'll be in touch.");
        return;
      }
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      return;
    }

    setStatus('done');
    setMessage("You're on the list. Dates will hit your inbox first.");
  };

  return (
    <div className="notify-signup">
      <p className="notify-label">
        <Bell size={14} strokeWidth={1.7} />
        Get notified when dates drop
      </p>

      {status === 'done' ? (
        <p className="notify-confirm" role="status">
          <Check size={17} strokeWidth={2} />
          {message}
        </p>
      ) : (
        <form className="notify-form" onSubmit={handleSubmit} noValidate>
          <input
            className="notify-input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="your@email.com"
            aria-label="Email address"
            aria-invalid={status === 'error'}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === 'error') setStatus('idle');
            }}
          />
          <button className="notify-button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Joining…' : <>Notify me <ArrowUpRight size={15} strokeWidth={2} /></>}
          </button>
        </form>
      )}

      {status === 'error' && <p className="notify-error" role="alert">{message}</p>}
      {status === 'done' && <p className="notify-note">One email when the 2027 dates are announced. No spam.</p>}
    </div>
  );
}
