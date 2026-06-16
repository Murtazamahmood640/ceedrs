import { useFormContext } from 'react-hook-form';
import { RegistrationData } from '@/lib/registration-schema';
import { CreditCard, MapPin, Building, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Step4Payment() {
  const { register, watch, formState: { errors }, setValue } = useFormContext<RegistrationData>();
  const [isProcessing, setIsProcessing] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  const selectedPlan = watch('planSelection.plan');
  
  if (selectedPlan === 'enterprise') {
    return (
      <div className="flex flex-col gap-8 items-center text-center py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
          <Building className="h-10 w-10" />
        </div>
        <h2 className="text-3xl font-extrabold text-foreground">Enterprise Plan Selected</h2>
        <p className="text-muted-foreground text-lg max-w-lg">
          Because you've selected our Enterprise tier, we skip the credit card step. Our sales team will reach out to configure your custom SLA and dedicated support package.
        </p>
        <div className="bg-surface-elevated/50 border border-border rounded-xl p-4 mt-4 w-full max-w-md">
          <p className="text-sm font-semibold text-foreground">No payment required today.</p>
        </div>
      </div>
    );
  }

  const handleApplyPromo = () => {
    if (!promoCode) return;
    setIsProcessing(true);
    setTimeout(() => {
      if (promoCode.toUpperCase() === 'LAUNCH20') {
        setPromoStatus('valid');
        setValue('payment.promoCode', promoCode);
      } else {
        setPromoStatus('invalid');
      }
      setIsProcessing(false);
    }, 800);
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2">Set up your billing</h2>
        <p className="text-muted-foreground text-lg">Your 14-day trial starts today. You won't be charged until the trial ends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Payment Form */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          <div className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-border bg-surface-elevated/30 flex items-center gap-2">
              <Lock className="h-4 w-4 text-green-500" />
              <span className="text-sm font-bold text-foreground">Secure Payment via Stripe</span>
            </div>
            <div className="p-6 flex flex-col gap-4">
              
              {/* Mock Stripe Card Element */}
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Card Information <span className="text-red-500">*</span></label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="4242  4242  4242  4242"
                    className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-t-xl focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono tracking-widest text-sm"
                  />
                  <div className="flex">
                    <input 
                      type="text" 
                      placeholder="MM / YY"
                      className="w-1/2 px-4 py-3 bg-background border border-border border-t-0 border-r-0 rounded-bl-xl focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
                    />
                    <input 
                      type="text" 
                      placeholder="CVC"
                      className="w-1/2 px-4 py-3 bg-background border border-border border-t-0 rounded-br-xl focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                  <Lock className="h-3 w-3" /> PCI Compliant. We never store your card data.
                </p>
              </div>

            </div>
          </div>

          <div className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-border bg-surface-elevated/30">
              <span className="text-sm font-bold text-foreground">Billing Address</span>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-foreground mb-1.5">Name on Card <span className="text-red-500">*</span></label>
                <input type="text" {...register('payment.billingName')} className={`w-full px-4 py-2.5 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm ${errors.payment?.billingName ? 'border-red-500' : 'border-border'}`} />
                {errors.payment?.billingName && <p className="text-red-500 text-xs mt-1">{errors.payment.billingName.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-foreground mb-1.5">Street Address <span className="text-red-500">*</span></label>
                <input type="text" {...register('payment.billingAddress')} className={`w-full px-4 py-2.5 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm ${errors.payment?.billingAddress ? 'border-red-500' : 'border-border'}`} />
                {errors.payment?.billingAddress && <p className="text-red-500 text-xs mt-1">{errors.payment.billingAddress.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-1.5">City <span className="text-red-500">*</span></label>
                <input type="text" {...register('payment.billingCity')} className={`w-full px-4 py-2.5 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm ${errors.payment?.billingCity ? 'border-red-500' : 'border-border'}`} />
                {errors.payment?.billingCity && <p className="text-red-500 text-xs mt-1">{errors.payment.billingCity.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-1.5">Country <span className="text-red-500">*</span></label>
                <select {...register('payment.billingCountry')} className={`w-full px-4 py-2.5 bg-background border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm ${errors.payment?.billingCountry ? 'border-red-500' : 'border-border'}`}>
                  <option value="">Select...</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="PK">Pakistan</option>
                  <option value="AE">UAE</option>
                </select>
                {errors.payment?.billingCountry && <p className="text-red-500 text-xs mt-1">{errors.payment.billingCountry.message}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary sidebar */}
        <div className="lg:col-span-2">
          <div className="bg-surface-elevated/40 border border-border rounded-2xl p-6 sticky top-24">
            <h3 className="font-bold text-lg text-foreground mb-4 border-b border-border/50 pb-2">Order Summary</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Plan</span>
                <span className="font-bold capitalize text-foreground">{watch('planSelection.plan')} Plan</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Seats</span>
                <span className="font-bold text-foreground">{watch('planSelection.seats')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Billing Cycle</span>
                <span className="font-bold capitalize text-foreground">{watch('planSelection.billingCycle')}</span>
              </div>
              {watch('planSelection.billingCycle') === 'annual' && (
                <div className="flex justify-between text-sm text-green-500 font-medium">
                  <span>Discount</span>
                  <span>-2 Months Free</span>
                </div>
              )}
            </div>

            <div className="border-t border-border/50 pt-4 mb-6">
              <div className="flex justify-between items-end">
                <span className="font-bold text-foreground">Due Today</span>
                <span className="text-3xl font-extrabold text-foreground">$0.00</span>
              </div>
              <p className="text-xs text-muted-foreground text-right mt-1">Free 14-day trial</p>
            </div>

            <div className="bg-background rounded-lg border border-border p-1 flex mb-4">
              <input 
                type="text" 
                placeholder="Promo code" 
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                className="flex-1 bg-transparent px-3 py-2 text-sm focus:outline-none"
              />
              <button 
                type="button" 
                onClick={handleApplyPromo}
                disabled={isProcessing || !promoCode}
                className="bg-surface-elevated hover:bg-border text-foreground px-4 py-2 rounded-md text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? '...' : 'Apply'}
              </button>
            </div>
            {promoStatus === 'valid' && <p className="text-green-500 text-xs mb-4">Promo code applied successfully!</p>}
            {promoStatus === 'invalid' && <p className="text-red-500 text-xs mb-4">Invalid promo code.</p>}

          </div>
        </div>

      </div>
    </div>
  );
}
