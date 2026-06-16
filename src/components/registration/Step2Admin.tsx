import { useFormContext } from 'react-hook-form';
import { RegistrationData } from '@/lib/registration-schema';
import { User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export function Step2Admin() {
  const { register, watch, formState: { errors } } = useFormContext<RegistrationData>();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const password = watch('admin.password') || '';

  // Calculate password strength
  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  
  let strength = 0;
  if (hasMinLen) strength += 1;
  if (hasUpper) strength += 1;
  if (hasNumber) strength += 1;
  if (password.length > 12 && hasUpper && hasNumber && /[!@#$%^&*]/.test(password)) strength += 1;

  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-red-500', 'bg-amber-500', 'bg-green-400', 'bg-green-600'];

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2">Create your Admin Account</h2>
        <p className="text-muted-foreground text-lg">You will be the Super Admin for this organisation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* First Name */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">First Name <span className="text-red-500">*</span></label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type="text" 
              {...register('admin.firstName')}
              placeholder="e.g. Ahmed"
              className={`w-full pl-12 pr-4 py-3 bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.admin?.firstName ? 'border-red-500' : 'border-border'}`}
            />
          </div>
          {errors.admin?.firstName && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.admin.firstName.message}</p>}
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">Last Name <span className="text-red-500">*</span></label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type="text" 
              {...register('admin.lastName')}
              placeholder="e.g. Khan"
              className={`w-full pl-12 pr-4 py-3 bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.admin?.lastName ? 'border-red-500' : 'border-border'}`}
            />
          </div>
          {errors.admin?.lastName && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.admin.lastName.message}</p>}
        </div>

        {/* Work Email */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-foreground mb-2">Work Email <span className="text-red-500">*</span></label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type="email" 
              {...register('admin.workEmail')}
              placeholder="ahmed@company.com"
              className={`w-full pl-12 pr-4 py-3 bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.admin?.workEmail ? 'border-red-500' : 'border-border'}`}
            />
          </div>
          {errors.admin?.workEmail && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.admin.workEmail.message}</p>}
          <p className="text-muted-foreground text-xs mt-1.5">This will be your primary login email.</p>
        </div>

        {/* Phone Number */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-foreground mb-2">Phone Number <span className="text-red-500">*</span></label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type="tel" 
              {...register('admin.phone')}
              placeholder="+92 300 1234567"
              className={`w-full pl-12 pr-4 py-3 bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.admin?.phone ? 'border-red-500' : 'border-border'}`}
            />
          </div>
          {errors.admin?.phone && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.admin.phone.message}</p>}
          <p className="text-muted-foreground text-xs mt-1.5">Used for 2FA and important support updates.</p>
        </div>

        {/* Password */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-foreground mb-2">Master Password <span className="text-red-500">*</span></label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type={showPassword ? "text" : "password"} 
              {...register('admin.password')}
              placeholder="Min 8 characters"
              className={`w-full pl-12 pr-12 py-3 bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.admin?.password ? 'border-red-500' : 'border-border'}`}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          
          {/* Password Strength Meter */}
          {password.length > 0 && (
            <div className="mt-3">
              <div className="flex gap-1 mb-1.5 h-1.5">
                {[1, 2, 3, 4].map(level => (
                  <div key={level} className={`flex-1 rounded-full transition-colors duration-300 ${strength >= level ? strengthColors[Math.max(0, strength - 1)] : 'bg-surface-elevated border border-border/50'}`} />
                ))}
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className={`font-semibold ${strength > 0 ? strengthColors[Math.max(0, strength - 1)].replace('bg-', 'text-') : 'text-muted-foreground'}`}>
                  {strength > 0 ? strengthLabels[strength - 1] : 'Too weak'}
                </span>
                <span className="text-muted-foreground flex gap-3">
                  <span className={hasMinLen ? 'text-green-500' : ''}>8+ chars</span>
                  <span className={hasUpper ? 'text-green-500' : ''}>1 Uppercase</span>
                  <span className={hasNumber ? 'text-green-500' : ''}>1 Number</span>
                </span>
              </div>
            </div>
          )}
          {errors.admin?.password && !password && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.admin.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-foreground mb-2">Confirm Password <span className="text-red-500">*</span></label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type={showConfirmPassword ? "text" : "password"} 
              {...register('admin.confirmPassword')}
              placeholder="Re-enter password"
              className={`w-full pl-12 pr-12 py-3 bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.admin?.confirmPassword ? 'border-red-500' : 'border-border'}`}
            />
            <button 
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {errors.admin?.confirmPassword && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.admin.confirmPassword.message}</p>}
        </div>

      </div>
    </div>
  );
}
