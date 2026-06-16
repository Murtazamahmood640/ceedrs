import { z } from 'zod';

export const companySchema = z.object({
  companyName: z.string().min(3, 'Company name must be at least 3 characters').max(100),
  companySlug: z.string().min(3, 'Slug must be at least 3 characters').max(50).regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens allowed'),
  industry: z.string().min(1, 'Please select an industry'),
  companySize: z.string().min(1, 'Please select a company size'),
  country: z.string().min(1, 'Please select a country'),
  timezone: z.string().min(1, 'Please select a timezone'),
  currency: z.string().min(1, 'Please select a currency'),
});

export const adminSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters').regex(/^[a-zA-Z\s]+$/, 'Only alphabets allowed'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').regex(/^[a-zA-Z\s]+$/, 'Only alphabets allowed'),
  workEmail: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Please enter a valid phone number'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const planSchema = z.object({
  plan: z.enum(['starter', 'growth', 'professional', 'enterprise']),
  billingCycle: z.enum(['monthly', 'annual']),
  seats: z.number().min(5, 'Minimum 5 seats required'),
});

export const paymentSchema = z.object({
  billingName: z.string().min(2, 'Name on card is required'),
  billingAddress: z.string().min(5, 'Street address is required'),
  billingCity: z.string().min(2, 'City is required'),
  billingCountry: z.string().min(1, 'Country is required'),
  promoCode: z.string().optional(),
});

export const registrationSchema = z.object({
  company: companySchema,
  admin: adminSchema,
  planSelection: planSchema,
  payment: paymentSchema,
  termsAccepted: z.boolean().refine(val => val === true, 'You must accept the terms to continue'),
});

export type RegistrationData = z.infer<typeof registrationSchema>;

export const defaultRegistrationData: RegistrationData = {
  company: {
    companyName: '',
    companySlug: '',
    industry: '',
    companySize: '',
    country: '',
    timezone: '',
    currency: '',
  },
  admin: {
    firstName: '',
    lastName: '',
    workEmail: '',
    phone: '',
    password: '',
    confirmPassword: '',
  },
  planSelection: {
    plan: 'starter',
    billingCycle: 'annual',
    seats: 5,
  },
  payment: {
    billingName: '',
    billingAddress: '',
    billingCity: '',
    billingCountry: '',
    promoCode: '',
  },
  termsAccepted: false,
};
