import { useFormContext } from 'react-hook-form';
import { RegistrationData } from '@/lib/registration-schema';
import { Building, Globe, MapPin, Hash, CheckCircle2, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Step1Company() {
  const { register, watch, setValue, formState: { errors } } = useFormContext<RegistrationData>();
  const [slugStatus, setSlugStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle');

  const companyName = watch('company.companyName');
  const companySlug = watch('company.companySlug');

  // Auto-generate slug from name if user hasn't manually edited it
  useEffect(() => {
    if (companyName && !watch('company.companySlug')) {
      const generated = companyName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
      setValue('company.companySlug', generated, { shouldValidate: true });
    }
  }, [companyName, setValue, watch]);

  // Mock debounced slug availability check
  useEffect(() => {
    if (!companySlug || companySlug.length < 3) {
      setSlugStatus('idle');
      return;
    }
    setSlugStatus('checking');
    const timer = setTimeout(() => {
      // Mock: any slug with 'taken' is taken, else available
      if (companySlug.includes('taken')) {
        setSlugStatus('taken');
      } else {
        setSlugStatus('available');
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [companySlug]);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2">Tell us about your organisation</h2>
        <p className="text-muted-foreground text-lg">We'll use this to set up your dedicated workspace.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Company Name */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-foreground mb-2">Company Name <span className="text-red-500">*</span></label>
          <div className="relative">
            <Building className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type="text" 
              {...register('company.companyName')}
              placeholder="e.g. ByteHawk Agency"
              className={`w-full pl-12 pr-4 py-3 bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.company?.companyName ? 'border-red-500' : 'border-border'}`}
            />
          </div>
          {errors.company?.companyName && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.company.companyName.message}</p>}
        </div>

        {/* Company Slug */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-foreground mb-2">Workspace URL <span className="text-red-500">*</span></label>
          <div className="flex items-center">
            <div className="bg-surface-elevated border border-r-0 border-border rounded-l-xl px-4 py-3 text-muted-foreground font-medium text-sm">
              https://
            </div>
            <div className="relative flex-1">
              <input 
                type="text" 
                {...register('company.companySlug')}
                placeholder="bytehawk-agency"
                className={`w-full px-4 py-3 bg-background border rounded-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.company?.companySlug ? 'border-red-500' : 'border-border'}`}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                {slugStatus === 'checking' && <div className="h-4 w-4 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin"></div>}
                {slugStatus === 'available' && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                {slugStatus === 'taken' && <XCircle className="h-5 w-5 text-red-500" />}
              </div>
            </div>
            <div className="bg-surface-elevated border border-l-0 border-border rounded-r-xl px-4 py-3 text-muted-foreground font-medium text-sm">
              .bythawkhr.com
            </div>
          </div>
          {errors.company?.companySlug && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.company.companySlug.message}</p>}
          {slugStatus === 'taken' && !errors.company?.companySlug && <p className="text-red-500 text-xs mt-1.5 font-medium">This workspace URL is already taken.</p>}
          <p className="text-muted-foreground text-xs mt-1.5">This is where your employees will log in.</p>
        </div>

        {/* Industry */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">Industry <span className="text-red-500">*</span></label>
          <div className="relative">
            <select 
              {...register('company.industry')}
              className={`w-full pl-4 pr-10 py-3 bg-background border rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.company?.industry ? 'border-red-500' : 'border-border'}`}
            >
              <option value="">Select Industry...</option>
              <option value="Technology">Technology</option>
              <option value="Agency / Creative">Agency / Creative</option>
              <option value="Finance">Finance</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
              <option value="Retail">Retail</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Other">Other</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
          {errors.company?.industry && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.company.industry.message}</p>}
        </div>

        {/* Company Size */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">Company Size <span className="text-red-500">*</span></label>
          <div className="relative">
            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <select 
              {...register('company.companySize')}
              className={`w-full pl-12 pr-10 py-3 bg-background border rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.company?.companySize ? 'border-red-500' : 'border-border'}`}
            >
              <option value="">Select Size...</option>
              <option value="1-10">1–10 employees</option>
              <option value="11-50">11–50 employees</option>
              <option value="51-200">51–200 employees</option>
              <option value="201-500">201–500 employees</option>
              <option value="500+">500+ employees</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
          {errors.company?.companySize && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.company.companySize.message}</p>}
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">Country <span className="text-red-500">*</span></label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <select 
              {...register('company.country')}
              className={`w-full pl-12 pr-10 py-3 bg-background border rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.company?.country ? 'border-red-500' : 'border-border'}`}
            >
              <option value="">Select Country...</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Pakistan">Pakistan</option>
              <option value="India">India</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="United Arab Emirates">United Arab Emirates</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
          {errors.company?.country && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.company.country.message}</p>}
        </div>

        {/* Currency */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">Currency <span className="text-red-500">*</span></label>
          <div className="relative">
            <select 
              {...register('company.currency')}
              className={`w-full pl-4 pr-10 py-3 bg-background border rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.company?.currency ? 'border-red-500' : 'border-border'}`}
            >
              <option value="">Select Currency...</option>
              <option value="USD">USD — US Dollar</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="PKR">PKR — Pakistani Rupee</option>
              <option value="INR">INR — Indian Rupee</option>
              <option value="CAD">CAD — Canadian Dollar</option>
              <option value="AUD">AUD — Australian Dollar</option>
              <option value="AED">AED — UAE Dirham</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
          {errors.company?.currency && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.company.currency.message}</p>}
        </div>

        {/* Timezone */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-foreground mb-2">Timezone <span className="text-red-500">*</span></label>
          <div className="relative">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <select 
              {...register('company.timezone')}
              className={`w-full pl-12 pr-10 py-3 bg-background border rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.company?.timezone ? 'border-red-500' : 'border-border'}`}
            >
              <option value="">Select Timezone...</option>
              <option value="America/New_York">Eastern Time (US & Canada)</option>
              <option value="America/Los_Angeles">Pacific Time (US & Canada)</option>
              <option value="Europe/London">London</option>
              <option value="Asia/Karachi">Asia/Karachi (PKT, UTC+5)</option>
              <option value="Asia/Kolkata">Asia/Kolkata (IST, UTC+5:30)</option>
              <option value="Asia/Dubai">Asia/Dubai (GST, UTC+4)</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
          {errors.company?.timezone && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.company.timezone.message}</p>}
          <p className="text-muted-foreground text-xs mt-1.5">This determines your default attendance and payroll cutoffs.</p>
        </div>

      </div>
    </div>
  );
}
