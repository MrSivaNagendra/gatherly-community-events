import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function GoogleSignIn({ role = 'participant', onSuccess }) {
  const ref = useRef(null); const { googleLogin } = useAuth(); const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  useEffect(() => {
    if (!clientId) return;
    const render = () => { window.google?.accounts.id.initialize({ client_id: clientId, callback: async ({ credential }) => { try { await googleLogin(credential, role); toast.success('Signed in with Google'); onSuccess?.(); } catch (error) { toast.error(error.message); } } }); window.google?.accounts.id.renderButton(ref.current, { theme: 'outline', size: 'large', width: ref.current?.offsetWidth || 360, text: 'continue_with', shape: 'rectangular' }); };
    if (window.google?.accounts) render(); else { const script = document.createElement('script'); script.src = 'https://accounts.google.com/gsi/client'; script.async = true; script.defer = true; script.onload = render; document.head.appendChild(script); return () => script.remove(); }
  }, [clientId, googleLogin, role, onSuccess]);
  if (!clientId) return <button type="button" className="google-placeholder" onClick={() => toast('Add your Google Client ID to enable this button')}><span>G</span>Continue with Google</button>;
  return <div className="google-signin" ref={ref}/>;
}
