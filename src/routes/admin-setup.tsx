import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const Route = createFileRoute('/admin-setup')({
  component: AdminSetup,
});

function AdminSetup() {
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    const creds = localStorage.getItem('bythawk_admin_credentials');
    if (creds) {
      try {
        setData(JSON.parse(creds));
      } catch (e) {}
    } else {
      setData({ email: 'admin@company.com', companyName: 'Company' });
    }
  }, []);

  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const isValid = hasMinLen && hasUpper && hasNumber && password === confirmPassword && password !== '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setError('Please ensure passwords match and meet requirements.');
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call to save new password
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, this would set a session cookie/token
    localStorage.setItem('bythawk_session', 'active');
    
    // Redirect to the Admin Panel we built earlier (People module)
    navigate({ to: '/modules/people/dashboard' });
  };

  if (!data) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative font-sans">
      <div className="absolute inset-0 bg-primary/5 -z-10"></div>
      
      <div className="w-full max-w-md bg-surface-elevated border border-border rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <ShieldCheck className="h-12 w-12 mx-auto mb-4 opacity-90" />
          <h2 className="text-2xl font-extrabold mb-1">Set Master Password</h2>
          <p className="opacity-90 text-sm">Welcome, {data.email}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-6">
          <div className="bg-amber-500/10 border border-amber-500/20 text-amber-600 rounded-lg p-3 text-sm font-medium text-center">
            For security reasons, you must change your temporary password before accessing the Admin Panel.
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                className="w-full pl-12 pr-12 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Min 8 characters"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              <span className={`flex items-center gap-1 ${hasMinLen ? 'text-green-500' : 'text-muted-foreground'}`}>
                {hasMinLen && <CheckCircle2 className="h-3 w-3" />} 8+ chars
              </span>
              <span className={`flex items-center gap-1 ${hasUpper ? 'text-green-500' : 'text-muted-foreground'}`}>
                {hasUpper && <CheckCircle2 className="h-3 w-3" />} 1 Uppercase
              </span>
              <span className={`flex items-center gap-1 ${hasNumber ? 'text-green-500' : 'text-muted-foreground'}`}>
                {hasNumber && <CheckCircle2 className="h-3 w-3" />} 1 Number
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">Confirm New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input 
                type={showPassword ? "text" : "password"} 
                value={confirmPassword}
                onChange={e => { setConfirmPassword(e.target.value); setError(''); }}
                className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Re-enter password"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}

          <button 
            type="submit" 
            disabled={!isValid || isSubmitting}
            className={`mt-2 btn-primary py-4 w-full text-base font-bold flex items-center justify-center gap-2 transition-all ${(!isValid || isSubmitting) ? 'opacity-50 cursor-not-allowed' : 'shadow-lg hover:shadow-primary/25 cursor-pointer'}`}
          >
            {isSubmitting ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Save & Enter Dashboard'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
