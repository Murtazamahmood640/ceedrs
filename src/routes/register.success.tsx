import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function RegistrationSuccess() {
  const [email, setEmail] = useState('');
  
  useEffect(() => {
    const creds = localStorage.getItem('bythawk_admin_credentials');
    if (creds) {
      try {
        const parsed = JSON.parse(creds);
        setEmail(parsed.email);
      } catch (e) {}
    }
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background -z-10"></div>
      
      {/* Decorative circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-md w-full bg-surface-elevated/40 border border-border rounded-3xl p-8 lg:p-12 text-center shadow-2xl backdrop-blur-sm animate-in zoom-in-95 duration-700 fade-in">
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping"></div>
          <div className="relative w-full h-full bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg text-white">
            <CheckCircle2 className="h-12 w-12" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-foreground mb-4">Your account is being set up!</h1>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          We've sent your login details and setup instructions to <strong className="text-foreground">{email || 'your email'}</strong>. 
          Please check your inbox.
        </p>

        <div className="bg-background/80 border border-border rounded-xl p-4 flex items-start gap-4 mb-8 text-left">
          <Mail className="h-6 w-6 text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm text-foreground mb-1">Check your Spam folder</h4>
            <p className="text-xs text-muted-foreground">If you don't see our email within 5 minutes, please check your spam folder or request a new link.</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link to="/mock-email" className="btn-primary py-3.5 px-6 font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all flex items-center justify-center gap-2 group">
            Open Email Inbox (Mock) <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="btn-ghost py-3 text-sm font-semibold text-muted-foreground hover:text-foreground">
            Resend Email
          </button>
        </div>
      </div>
      
      <div className="mt-12 flex items-center gap-2 text-muted-foreground">
        <Building2 className="h-4 w-4" />
        <span className="text-sm font-bold tracking-tight">ByThawkHR</span>
      </div>
    </div>
  );
}
