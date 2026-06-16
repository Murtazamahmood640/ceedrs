import { useFormContext } from 'react-hook-form';
import { RegistrationData } from '@/lib/registration-schema';
import { Check, Users, Sparkles } from 'lucide-react';

const plans = [
  { id: 'starter', name: 'Starter', price: 3, description: 'Essential HR for small teams.', features: ['People Directory', 'Attendance tracking', 'Leave management', 'Basic Admin Panel'] },
  { id: 'growth', name: 'Growth', price: 6, description: 'Scale your operations.', features: ['Everything in Starter', 'Payroll processing', 'Expense management', 'Asset tracking', 'Basic Analytics'] },
  { id: 'professional', name: 'Professional', price: 10, description: 'Advanced tools for mid-market.', badge: 'Most Popular', features: ['Everything in Growth', 'Performance & Goals', 'Recruitment ATS', 'Shift scheduling', 'Travel management'] },
  { id: 'enterprise', name: 'Enterprise', price: 0, description: 'Full suite with dedicated support.', features: ['All 21 modules included', 'Training & Surveys', 'Disciplinary & Exit', 'Dedicated Account Manager', 'Custom SLA'] },
] as const;

export function Step3Plan() {
  const { watch, setValue } = useFormContext<RegistrationData>();
  
  const selectedPlan = watch('planSelection.plan');
  const billingCycle = watch('planSelection.billingCycle');
  const seats = watch('planSelection.seats');

  const handlePlanSelect = (planId: any) => {
    setValue('planSelection.plan', planId, { shouldValidate: true });
  };

  const currentPlanObj = plans.find(p => p.id === selectedPlan);
  const isEnterprise = selectedPlan === 'enterprise';
  
  const basePrice = currentPlanObj?.price || 0;
  const monthlyPricePerSeat = billingCycle === 'annual' ? basePrice * 0.8333 : basePrice; // Rough representation of 2 months free
  const totalMonthlyPrice = Math.round(monthlyPricePerSeat * seats);
  const totalAnnualPrice = Math.round(basePrice * 10 * seats);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-foreground mb-2">Choose your plan</h2>
          <p className="text-muted-foreground text-lg">You can change this later. Start with a 14-day free trial.</p>
        </div>
        
        {/* Billing Toggle */}
        <div className="bg-surface-elevated border border-border p-1 rounded-xl flex items-center shrink-0">
          <button 
            type="button"
            onClick={() => setValue('planSelection.billingCycle', 'monthly')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${billingCycle === 'monthly' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Monthly
          </button>
          <button 
            type="button"
            onClick={() => setValue('planSelection.billingCycle', 'annual')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${billingCycle === 'annual' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Annual <span className="bg-white/20 text-white text-[10px] px-1.5 py-0.5 rounded uppercase tracking-wider">2 Mo Free</span>
          </button>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {plans.map(plan => {
          const isSelected = selectedPlan === plan.id;
          return (
            <div 
              key={plan.id}
              onClick={() => handlePlanSelect(plan.id)}
              className={`relative rounded-2xl border-2 p-6 cursor-pointer transition-all duration-300 ${isSelected ? 'border-primary bg-primary/5 shadow-xl shadow-primary/10 scale-[1.02]' : 'border-border bg-surface-elevated/30 hover:border-primary/40 hover:bg-surface-elevated'}`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                  <Sparkles className="h-3 w-3" /> {plan.badge}
                </div>
              )}
              
              <div className="mb-4">
                <h3 className="text-xl font-extrabold text-foreground">{plan.name}</h3>
                <p className="text-xs text-muted-foreground mt-1 h-8">{plan.description}</p>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                {plan.price > 0 ? (
                  <>
                    <span className="text-3xl font-extrabold text-foreground">${plan.price}</span>
                    <span className="text-sm text-muted-foreground font-medium">/seat/mo</span>
                  </>
                ) : (
                  <span className="text-3xl font-extrabold text-foreground">Custom</span>
                )}
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className={`h-4 w-4 shrink-0 mt-0.5 ${isSelected ? 'text-primary' : 'text-green-500'}`} />
                    <span className={i === 0 && plan.id !== 'starter' ? 'font-bold text-foreground' : ''}>{f}</span>
                  </li>
                ))}
              </ul>
              
              <div className={`mt-auto w-full py-2.5 rounded-xl text-center text-sm font-bold transition-all ${isSelected ? 'bg-primary text-white shadow-md' : 'bg-surface-elevated text-foreground border border-border group-hover:border-primary/30'}`}>
                {isSelected ? 'Selected' : 'Select Plan'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Seat Count & Preview */}
      <div className="bg-surface-elevated/50 border border-border rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-bold text-foreground flex items-center gap-2 mb-2">
            <Users className="h-5 w-5 text-primary" /> How many seats do you need?
          </h3>
          <p className="text-sm text-muted-foreground">You can always add more seats later. Minimum 5 seats.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex items-center bg-background border border-border rounded-xl p-1 shadow-sm">
            <button 
              type="button"
              onClick={() => setValue('planSelection.seats', Math.max(5, seats - 1))}
              className="h-10 w-10 flex items-center justify-center text-foreground hover:bg-surface-elevated rounded-lg cursor-pointer transition-colors"
            >-</button>
            <input 
              type="number"
              min="5"
              value={seats}
              onChange={(e) => setValue('planSelection.seats', Math.max(5, parseInt(e.target.value) || 5))}
              className="w-16 text-center bg-transparent font-bold text-lg focus:outline-none"
            />
            <button 
              type="button"
              onClick={() => setValue('planSelection.seats', seats + 1)}
              className="h-10 w-10 flex items-center justify-center text-foreground hover:bg-surface-elevated rounded-lg cursor-pointer transition-colors"
            >+</button>
          </div>

          <div className="text-right">
            {!isEnterprise ? (
              <>
                <p className="text-sm text-muted-foreground font-medium mb-1">Estimated Total</p>
                <div className="flex items-baseline gap-1 justify-end">
                  <span className="text-3xl font-extrabold text-primary">${billingCycle === 'annual' ? totalAnnualPrice : totalMonthlyPrice}</span>
                  <span className="text-sm font-bold text-muted-foreground">/{billingCycle === 'annual' ? 'yr' : 'mo'}</span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2 text-primary font-bold">
                Contact Sales
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
