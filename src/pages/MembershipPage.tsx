import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FaCheckCircle, FaShieldAlt, FaGavel, FaHandshake, FaHeart, FaUsers, FaIdCard, FaCreditCard } from 'react-icons/fa';
import AshokaChakra from '../components/shared/AshokaChakra';
import PaymentButton from '../components/shared/PaymentButton';

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal',
];

const schema = z.object({
  name: z.string().min(2, 'Enter valid full name'),
  age: z.string().refine((v) => Number(v) >= 18 && Number(v) <= 70, 'Age must be between 18-70'),
  address: z.string().min(10, 'Enter complete address'),
  state: z.string().min(1, 'Select your state'),
  district: z.string().min(2, 'Enter your district'),
  occupation: z.string().min(2, 'Enter your occupation'),
  idNumber: z.string().min(8, 'Enter valid ID/Aadhaar number'),
});

type FormData = z.infer<typeof schema>;

const eligibilityCriteria = [
  'Indian citizen aged 18-70 years',
  'Must be engaged in any form of employment (organised or unorganised)',
  'Self-employed, gig workers, and informal sector workers are eligible',
  'Must submit valid government ID (Aadhaar/Voter ID/PAN)',
  'No criminal record in labour law violations',
];

const memberBenefits = [
  { icon: <FaShieldAlt />, title: 'Legal Protection', desc: 'Free legal aid and court representation' },
  { icon: <FaGavel />, title: 'Complaint Resolution', desc: 'Priority handling of your complaints' },
  { icon: <FaHandshake />, title: 'Union Support', desc: 'Collective bargaining assistance' },
  { icon: <FaHeart />, title: 'Welfare Benefits', desc: 'Access to welfare and social security schemes' },
  { icon: <FaUsers />, title: 'Community Network', desc: 'Connect with 50,000+ workers nationwide' },
  { icon: <FaIdCard />, title: 'Member Identity Card', desc: 'Official AILWSS membership card issued' },
];

const MembershipPage = () => {
  const { t } = useTranslation();
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [formData, setFormData] = useState<FormData | null>(null);
  const [memberId, setMemberId] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onFormSubmit = (data: FormData) => {
    setFormData(data);
    setStep('payment');
  };

  const onPaymentSuccess = (txnId: string) => {
    const id = `MEM-${Date.now().toString().slice(-8)}`;
    setMemberId(id);
    console.log('Membership payment success:', { txnId, memberId: id, formData });
    setStep('success');
  };

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="trio-bg-vivid text-white py-16 relative overflow-hidden">
<div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#FF9933] opacity-5 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#138808] opacity-5 -translate-x-1/3 translate-y-1/3" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 text-xs font-semibold mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#FF9933] animate-pulse" />
            Join 50,000+ Workers Nationwide
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            {t('membership.section_title')}
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-6">{t('membership.section_subtitle')}</p>
          <div className="flex items-center justify-center gap-0 mx-auto w-40">
            <div className="h-1 flex-1 bg-[#FF9933] rounded-l-full" />
            <div className="h-1 flex-1 bg-white opacity-50" />
            <div className="h-1 flex-1 bg-[#138808] rounded-r-full" />
          </div>
        </div>
      </section>

      {/* Eligibility & Benefits */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Eligibility */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#FF9933] flex items-center justify-center">
                  <FaShieldAlt className="text-white text-sm" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">{t('membership.eligibility_title')}</h2>
              </div>
              <div className="space-y-3">
                {eligibilityCriteria.map((criterion, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-orange-50 border border-orange-100">
                    <div className="w-6 h-6 bg-[#FF9933] rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{criterion}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#138808] flex items-center justify-center">
                  <FaHeart className="text-white text-sm" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">{t('membership.rights_title')}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {memberBenefits.map((b, i) => (
                  <div key={b.title} className="rounded-xl p-4 border border-gray-100 bg-white shadow-sm hover:-translate-y-0.5 transition-transform" style={{ borderLeftWidth: 3, borderLeftColor: i % 2 === 0 ? '#FF9933' : '#138808' }}>
                    <div className="text-xl mb-2" style={{ color: i % 2 === 0 ? '#FF9933' : '#138808' }}>{b.icon}</div>
                    <h3 className="font-bold text-gray-800 text-sm mb-1">{b.title}</h3>
                    <p className="text-gray-500 text-xs">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-12 trio-bg relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <AshokaChakra size={300} className="absolute top-0 right-0 chakra-spin" />
        </div>
        <div className="max-w-2xl mx-auto px-4 relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">{t('membership.cta_title')}</h2>
            <p className="text-blue-200 text-sm">{t('membership.cta_subtitle')}</p>
          </div>

          {/* Step indicators */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {['Form', 'Payment', 'Done'].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  (i === 0 && step === 'form') || (i === 1 && step === 'payment') || (i === 2 && step === 'success')
                    ? 'bg-saffron-400 text-white'
                    : (i === 0 && (step === 'payment' || step === 'success')) || (i === 1 && step === 'success')
                    ? 'bg-india-green-500 text-white'
                    : 'bg-white/20 text-white/60'
                }`}>
                  {(i === 0 && (step === 'payment' || step === 'success')) || (i === 1 && step === 'success')
                    ? '✓'
                    : i + 1}
                </div>
                <span className="text-white/60 text-sm">{s}</span>
                {i < 2 && <div className="w-8 h-0.5 bg-white/20" />}
              </div>
            ))}
          </div>

          {/* Step: Form */}
          {step === 'form' && (
            <form onSubmit={handleSubmit(onFormSubmit)} className="glass rounded-2xl p-6 md:p-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-sm font-medium mb-1">{t('membership.name')} *</label>
                  <input {...register('name')} placeholder="Full name" className={`input-field ${errors.name ? 'error' : ''}`} />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-1">{t('membership.age')} *</label>
                  <input {...register('age')} type="number" placeholder="Age" className={`input-field ${errors.age ? 'error' : ''}`} />
                  {errors.age && <p className="text-red-400 text-xs mt-1">{errors.age.message}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-white text-sm font-medium mb-1">{t('membership.address')} *</label>
                  <textarea {...register('address')} rows={2} placeholder="Full address" className={`input-field resize-none ${errors.address ? 'error' : ''}`} />
                  {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>}
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-1">{t('membership.state')} *</label>
                  <select {...register('state')} className={`input-field ${errors.state ? 'error' : ''}`}>
                    <option value="">Select State</option>
                    {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <p className="text-red-400 text-xs mt-1">{errors.state.message}</p>}
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-1">{t('membership.district')} *</label>
                  <input {...register('district')} placeholder="District" className={`input-field ${errors.district ? 'error' : ''}`} />
                  {errors.district && <p className="text-red-400 text-xs mt-1">{errors.district.message}</p>}
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-1">{t('membership.occupation')} *</label>
                  <input {...register('occupation')} placeholder="Your occupation" className={`input-field ${errors.occupation ? 'error' : ''}`} />
                  {errors.occupation && <p className="text-red-400 text-xs mt-1">{errors.occupation.message}</p>}
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-1">{t('membership.id_number')} *</label>
                  <input {...register('idNumber')} placeholder="Aadhaar / Voter ID / PAN" className={`input-field ${errors.idNumber ? 'error' : ''}`} />
                  {errors.idNumber && <p className="text-red-400 text-xs mt-1">{errors.idNumber.message}</p>}
                </div>
              </div>
              <div className="bg-saffron-400/20 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold">Annual Membership Fee</div>
                  <div className="text-white/70 text-xs">Valid for 1 year from registration</div>
                </div>
                <div className="text-saffron-400 text-2xl font-bold">₹500</div>
              </div>
              <button type="submit" className="btn-patriotic w-full flex items-center justify-center gap-2">
                <FaCreditCard /> Continue to Payment
              </button>
            </form>
          )}

          {/* Step: Payment */}
          {step === 'payment' && (
            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="text-white font-bold text-lg mb-4">Payment Summary</h3>
              <div className="bg-white/10 rounded-xl p-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm text-white/80">
                  <span>Membership Fee</span><span>₹500</span>
                </div>
                <div className="flex justify-between text-sm text-white/80">
                  <span>GST (0%)</span><span>₹0</span>
                </div>
                <div className="border-t border-white/20 pt-2 flex justify-between text-white font-bold">
                  <span>Total</span><span className="text-saffron-400 text-xl">₹500</span>
                </div>
              </div>
              <PaymentButton
                amount={500}
                description="AILWSS Annual Membership Fee"
                onSuccess={onPaymentSuccess}
                onFailure={() => alert('Payment failed. Please try again.')}
                label="Pay ₹500 via Razorpay"
                className="w-full justify-center"
              />
              <button onClick={() => setStep('form')} className="mt-3 w-full text-center text-white/60 text-sm hover:text-white transition-colors">
                ← Back to Form
              </button>
            </div>
          )}

          {/* Step: Success */}
          {step === 'success' && (
            <div className="glass rounded-2xl p-8 text-center">
              <FaCheckCircle className="text-india-green-400 text-6xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Welcome to AILWSS!</h3>
              <p className="text-blue-200 text-sm mb-6">{t('membership.success')}</p>
              <div className="bg-white/10 rounded-xl p-4 mb-6">
                <div className="text-gray-300 text-xs mb-1">Your Member ID</div>
                <div className="text-saffron-400 font-bold text-2xl font-mono">{memberId}</div>
              </div>
              <p className="text-white/60 text-xs">Your membership card will be sent to your registered address within 10-15 working days.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MembershipPage;
