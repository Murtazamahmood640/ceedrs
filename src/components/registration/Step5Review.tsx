import { useFormContext } from 'react-hook-form';
import { RegistrationData } from '@/lib/registration-schema';
import { Building, User, Sparkles, CreditCard, Edit2 } from 'lucide-react';

export function Step5Review({ goToStep }: { goToStep: (step: number) => void }) {
  const { watch, register, formState: { errors } } = useFormContext<RegistrationData>();
  
  const data = watch();

  const maskedPhone = data.admin.phone ? data.admin.phone.replace(/(\d{3})\d+(\d{3})/, '$1 *** $2') : '';
  const maskedCard = '**** **** **** 4242';

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2">Review & Confirm</h2>
        <p className="text-muted-foreground text-lg">Please review your details before we set up your workspace.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Company Summary */}
        <div className="bg-surface-elevated/40 border border-border rounded-2xl p-6 relative group">
          <button type="button" onClick={() => goToStep(1)} className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100 cursor-pointer p-2">
            <Edit2 className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-3 mb-4 text-foreground font-bold border-b border-border/50 pb-2">
            <Building className="h-5 w-5 text-primary" /> Company
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Name</span> <span className="font-semibold">{data.company.companyName}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">URL</span> <span className="font-semibold">{data.company.companySlug}.bythawkhr.com</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Industry</span> <span className="font-semibold">{data.company.industry}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Size</span> <span className="font-semibold">{data.company.companySize} employees</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Location</span> <span className="font-semibold">{data.company.country} ({data.company.timezone})</span></div>
          </div>
        </div>

        {/* Admin Summary */}
        <div className="bg-surface-elevated/40 border border-border rounded-2xl p-6 relative group">
          <button type="button" onClick={() => goToStep(2)} className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100 cursor-pointer p-2">
            <Edit2 className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-3 mb-4 text-foreground font-bold border-b border-border/50 pb-2">
            <User className="h-5 w-5 text-primary" /> Admin Account
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Name</span> <span className="font-semibold">{data.admin.firstName} {data.admin.lastName}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Email</span> <span className="font-semibold">{data.admin.workEmail}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Phone</span> <span className="font-semibold">{maskedPhone}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Password</span> <span className="font-semibold tracking-widest">********</span></div>
          </div>
        </div>

        {/* Plan Summary */}
        <div className="bg-surface-elevated/40 border border-border rounded-2xl p-6 relative group">
          <button type="button" onClick={() => goToStep(3)} className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100 cursor-pointer p-2">
            <Edit2 className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-3 mb-4 text-foreground font-bold border-b border-border/50 pb-2">
            <Sparkles className="h-5 w-5 text-primary" /> Subscription Plan
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Plan</span> <span className="font-semibold capitalize">{data.planSelection.plan}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Seats</span> <span className="font-semibold">{data.planSelection.seats}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Billing Cycle</span> <span className="font-semibold capitalize">{data.planSelection.billingCycle}</span></div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-surface-elevated/40 border border-border rounded-2xl p-6 relative group">
          <button type="button" onClick={() => goToStep(4)} className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100 cursor-pointer p-2">
            <Edit2 className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-3 mb-4 text-foreground font-bold border-b border-border/50 pb-2">
            <CreditCard className="h-5 w-5 text-primary" /> Billing Details
          </div>
          {data.planSelection.plan === 'enterprise' ? (
            <div className="text-sm text-muted-foreground flex items-center justify-center h-24">
              Enterprise - Custom Invoicing
            </div>
          ) : (
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Card</span> <span className="font-semibold">{maskedCard}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Name on Card</span> <span className="font-semibold">{data.payment.billingName}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Billing Address</span> <span className="font-semibold text-right max-w-[200px] truncate">{data.payment.billingAddress}, {data.payment.billingCity}</span></div>
            </div>
          )}
        </div>

      </div>

      <div className="bg-primary/5 border-l-4 border-primary p-4 mt-4">
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative flex items-center mt-0.5">
            <input 
              type="checkbox" 
              {...register('termsAccepted')}
              className="w-5 h-5 appearance-none border-2 border-primary/50 rounded bg-background checked:bg-primary checked:border-primary transition-colors cursor-pointer"
            />
            <svg className="absolute w-5 h-5 pointer-events-none opacity-0 text-white scale-50 transition-all peer-checked:scale-100 group-has-[:checked]:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              I agree to the <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>
            </p>
            <p className="text-xs text-muted-foreground mt-1">I understand that I will be charged after the 14-day free trial ends unless I cancel my subscription.</p>
          </div>
        </label>
        {errors.termsAccepted && <p className="text-red-500 text-xs mt-2 ml-8 font-bold">{errors.termsAccepted.message}</p>}
      </div>
    </div>
  );
}
