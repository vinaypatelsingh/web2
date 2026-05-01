import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FaFileAlt, FaCheckCircle, FaCopy, FaExclamationTriangle } from 'react-icons/fa';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit mobile number'),
  state: z.string().min(1, 'Please select a state'),
  district: z.string().min(1, 'Please enter district'),
  category: z.string().min(1, 'Please select a category'),
  description: z.string().min(20, 'Please describe your complaint in at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal',
];

const ComplaintBox = () => {
  const { t } = useTranslation();
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      // API stub - replace with real endpoint
      console.log('Complaint submitted:', data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const id = `CMP-${Date.now().toString().slice(-8)}`;
      setTrackingId(id);
      reset();
    } catch {
      alert(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const copyId = () => {
    if (trackingId) {
      navigator.clipboard.writeText(trackingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="py-16 md:py-20 relative overflow-hidden trio-bg" id="complaint">

      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-5 -translate-x-1/2 -translate-y-1/2" style={{ background: '#FF9933' }} />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-5 translate-x-1/3 translate-y-1/3" style={{ background: '#138808' }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">

        {/* Section header — shown on home page */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4" style={{ background: '#FF9933' }}>
            <FaFileAlt className="text-white text-xl" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2 tracking-tight">
            {t('complaint.section_title')}
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto">
            We are here to help you resolve your labour issues
          </p>
          {/* Tricolor divider */}
          <div className="flex items-center justify-center gap-0 mx-auto w-32 mt-4">
            <div className="h-1 flex-1 bg-[#FF9933] rounded-l-full" />
            <div className="h-1 flex-1 bg-white opacity-40" />
            <div className="h-1 flex-1 bg-[#138808] rounded-r-full" />
          </div>
        </div>

        {/* Success state */}
        {trackingId ? (
          <div className="glass rounded-2xl p-10 text-center">
            <FaCheckCircle className="text-india-green-400 text-5xl mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">
              Complaint Submitted Successfully!
            </h3>
            <p className="text-gray-300 mb-6 text-sm">{t('complaint.success')}</p>
            <div className="flex items-center justify-center gap-3 bg-white/10 rounded-xl p-4 mb-6">
              <span className="text-saffron-400 font-bold text-2xl font-mono tracking-widest">
                {trackingId}
              </span>
              <button onClick={copyId} className="text-white hover:text-saffron-400 transition-colors" title="Copy ID">
                <FaCopy />
              </button>
            </div>
            {copied && <p className="text-india-green-400 text-xs mb-4">Copied to clipboard!</p>}
            <div className="bg-saffron-400/20 border border-saffron-400/30 rounded-xl p-4 text-left mb-6">
              <div className="flex items-start gap-2">
                <FaExclamationTriangle className="text-saffron-400 mt-0.5 flex-shrink-0" />
                <p className="text-gray-200 text-sm">
                  Please save this tracking ID. You can use it to check the status of your complaint.
                  Our team will contact you within 2-3 working days.
                </p>
              </div>
            </div>
            <button
              onClick={() => setTrackingId(null)}
              className="btn-patriotic"
            >
              File Another Complaint
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit(onSubmit)} className="bg-white shadow-2xl rounded-2xl p-6 md:p-10 border border-gray-100 relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-saffron-400 via-navy-500 to-india-green-500 rounded-t-2xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">

              {/* Name */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  {...register('name')}
                  placeholder="Enter your full name"
                  className={`input-field ${errors.name ? 'error' : ''}`}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Mobile Number *
                </label>
                <input
                  {...register('mobile')}
                  placeholder="10-digit mobile number"
                  className={`input-field ${errors.mobile ? 'error' : ''}`}
                  type="tel"
                  maxLength={10}
                />
                {errors.mobile && (
                  <p className="text-red-400 text-xs mt-1">{errors.mobile.message}</p>
                )}
              </div>

              {/* State */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  State *
                </label>
                <select
                  {...register('state')}
                  className={`input-field ${errors.state ? 'error' : ''}`}
                >
                  <option value="">Select State</option>
                  {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && (
                  <p className="text-red-400 text-xs mt-1">{errors.state.message}</p>
                )}
              </div>

              {/* District */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  District *
                </label>
                <input
                  {...register('district')}
                  placeholder="Enter your district"
                  className={`input-field ${errors.district ? 'error' : ''}`}
                />
                {errors.district && (
                  <p className="text-red-400 text-xs mt-1">{errors.district.message}</p>
                )}
              </div>

              {/* Category */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Complaint Category *
                </label>
                <select
                  {...register('category')}
                  className={`input-field ${errors.category ? 'error' : ''}`}
                >
                  <option value="">Select Category</option>
                  <option value="wage">{t('complaint.categories.wage')}</option>
                  <option value="harassment">{t('complaint.categories.harassment')}</option>
                  <option value="unsafe">{t('complaint.categories.unsafe')}</option>
                  <option value="legal">{t('complaint.categories.legal')}</option>
                  <option value="other">{t('complaint.categories.other')}</option>
                </select>
                {errors.category && (
                  <p className="text-red-400 text-xs mt-1">{errors.category.message}</p>
                )}
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Complaint Description *
                </label>
                <textarea
                  {...register('description')}
                  rows={4}
                  placeholder="Describe your complaint in detail (min 20 characters)..."
                  className={`input-field resize-none ${errors.description ? 'error' : ''}`}
                />
                {errors.description && (
                  <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>
                )}
              </div>

              {/* File upload */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Upload Documents (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-saffron-500 hover:bg-gray-50 transition-all cursor-pointer group">
                  <FaFileAlt className="text-gray-300 group-hover:text-saffron-400 text-4xl mx-auto mb-3 transition-colors" />
                  <p className="text-gray-600 text-sm font-medium">
                    Drag & drop files here, or <span className="text-saffron-500 underline font-semibold">browse</span>
                  </p>
                  <p className="text-gray-400 text-xs mt-2">PDF, JPG, PNG (max 5MB)</p>
                  <input type="file" className="sr-only" accept=".pdf,.jpg,.jpeg,.png" />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <p className="text-gray-500 text-xs font-medium">
                * Required fields. Your complaint will be assigned a unique tracking ID.
              </p>
              <button
                type="submit"
                disabled={loading}
                className="btn-patriotic flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {loading ? (
                  <>
                    <div className="spinner w-4 h-4" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <FaFileAlt />
                    {t('complaint.submit')}
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default ComplaintBox;
