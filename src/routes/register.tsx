import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Sparkles, Building, User, CreditCard, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { registrationSchema, defaultRegistrationData, RegistrationData } from '@/lib/registration-schema';

import { Step1Company } from '@/components/registration/Step1Company';
import { Step2Admin } from '@/components/registration/Step2Admin';
import { Step3Plan } from '@/components/registration/Step3Plan';
import { Step4Payment } from '@/components/registration/Step4Payment';
import { Step5Review } from '@/components/registration/Step5Review';

const steps = [
  { id: 1, title: 'Company', icon: Building },
  { id: 2, title: 'Admin', icon: User },
  { id: 3, title: 'Plan', icon: Sparkles },
  { id: 4, title: 'Payment', icon: CreditCard },
  { id: 5, title: 'Review', icon: CheckCircle2 },
];

export default function RegistrationWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);

  const methods = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: defaultRegistrationData,
    mode: 'onChange',
  });

  const { formState: { isValid, isSubmitting }, getValues, trigger, reset } = methods;

  // Auto-load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('bythawk_registration_draft');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        reset(parsed);
      } catch (e) {
        console.error('Failed to parse registration draft', e);
      }
    }
    setIsLoaded(true);
  }, [reset]);

  // Auto-save to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    const subscription = methods.watch((value) => {
      localStorage.setItem('bythawk_registration_draft', JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [methods, isLoaded]);

  const handleNext = async () => {
    let fieldsToValidate: any = [];
    if (currentStep === 1) fieldsToValidate = ['company'];
    if (currentStep === 2) fieldsToValidate = ['admin'];
    if (currentStep === 3) fieldsToValidate = ['planSelection'];
    if (currentStep === 4) fieldsToValidate = ['payment'];

    const stepValid = await trigger(fieldsToValidate);
    if (stepValid) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: RegistrationData) => {
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create Org in "Backend" (mock)
    localStorage.setItem('bythawk_admin_credentials', JSON.stringify({
      email: data.admin.workEmail,
      slug: data.company.companySlug,
      companyName: data.company.companyName,
      plan: data.planSelection.plan
    }));
    
    // Clear draft
    localStorage.removeItem('bythawk_registration_draft');
    
    // Navigate to Success
    navigate('/register/success');
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Header */}
      <header className="h-16 border-b border-border bg-surface-elevated/50 backdrop-blur-md flex items-center justify-center shrink-0 z-10 sticky top-0">
        <div className="flex items-center gap-2">
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-between  w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* Stepper */}
        <div className="mb-8 max-w-4xl mx-auto lg:mb-12">
  <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12 lg:gap-16 relative w-full">            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-border rounded-full -z-10 hidden sm:block"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full -z-10 hidden sm:block transition-all duration-500"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
            
            {steps.map((step) => {
              const isActive = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              return (
                <div key={step.id} className="flex flex-col items-center gap-2">
                  <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-full flex items-center justify-center border-2 transition-colors ${
                    isActive ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-110' : 
                    isCompleted ? 'bg-primary/10 border-primary text-primary' : 'bg-surface-elevated border-border text-muted-foreground'
                  }`}>
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-wider hidden sm:block ${
                    isActive ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Area */}
        <div className="uiverse-card flex-1 flex flex-col relative overflow-hidden animate-fade-in-up">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
          <div className="uiverse-card-content bg-surface-elevated/40 p-6 sm:p-8 lg:p-12 flex-1 flex flex-col">
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col flex-1">
                
                <div className="flex-1">
                  {currentStep === 1 && <Step1Company />}
                  {currentStep === 2 && <Step2Admin />}
                  {currentStep === 3 && <Step3Plan />}
                  {currentStep === 4 && <Step4Payment />}
                  {currentStep === 5 && <Step5Review goToStep={setCurrentStep} />}
                </div>

                {/* Footer Controls */}
                <div className="mt-12 pt-6 border-t border-border/50 flex items-center justify-between">
                  {currentStep > 1 ? (
                    <button 
                      type="button" 
                      onClick={handleBack}
                      className="btn-ghost py-3 px-6 text-sm flex items-center gap-2 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" /> Back
                    </button>
                  ) : <div></div>}

                  {currentStep < 5 ? (
                    <button 
                      type="button" 
                      onClick={handleNext}
                      className="btn-primary py-3 px-8 text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-primary/25"
                    >
                      Continue <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button 
                      type="submit" 
                      disabled={isSubmitting || !isValid}
                      className={`btn-primary py-3 px-10 text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-primary/25 ${isSubmitting || !isValid ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isSubmitting ? (
                        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <CheckCircle2 className="h-5 w-5" />
                      )}
                      {isSubmitting ? 'Setting up...' : 'Create My Account'}
                    </button>
                  )}
                </div>

              </form>
            </FormProvider>
          </div>
        </div>

      </main>
    </div>
  );
}
