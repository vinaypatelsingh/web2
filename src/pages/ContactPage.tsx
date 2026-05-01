import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import AshokaChakra from '../components/shared/AshokaChakra';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email('Enter valid email'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit mobile'),
  message: z.string().min(10, 'Message too short'),
});

type FormData = z.infer<typeof schema>;

const ContactPage = () => {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Contact form:', data);
    setSent(true);
    reset();
    setLoading(false);
  };

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="trio-bg-vivid text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <AshokaChakra size={350} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 chakra-spin" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{t('contact.section_title')}</h1>
          <p className="text-blue-200">{t('contact.section_subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-navy-500 mb-6">Get In Touch</h2>

              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 bg-saffron-100 text-saffron-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm mb-1">{t('contact.address')}</div>
                    <p className="text-gray-500 text-sm">123, Labour Bhawan, Connaught Place,<br />New Delhi - 110001, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 bg-india-green-100 text-india-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm mb-1">{t('contact.phone')}</div>
                    <p className="text-gray-500 text-sm">+91 98765 43210 / +91 11 1234 5678</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 bg-navy-100 text-navy-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm mb-1">{t('contact.email')}</div>
                    <p className="text-gray-500 text-sm">info@ailwss.org / complaints@ailwss.org</p>
                  </div>
                </div>
              </div>

              {/* Map embed placeholder */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-64 bg-gradient-to-br from-navy-100 to-blue-100 flex items-center justify-center">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-4xl text-navy-400 mx-auto mb-2" />
                  <p className="text-navy-500 font-medium text-sm">Labour Bhawan, New Delhi</p>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.9!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzAwLjAiTiA3N8KwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                    title="AILWSS Location"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-navy-500 mb-6">Send a Message</h2>

              {sent ? (
                <div className="bg-india-green-50 rounded-2xl p-8 text-center border border-india-green-200">
                  <FaCheckCircle className="text-india-green-500 text-5xl mx-auto mb-4" />
                  <h3 className="font-bold text-india-green-700 text-lg mb-2">Message Sent!</h3>
                  <p className="text-india-green-600 text-sm">{t('contact.success')}</p>
                  <button onClick={() => setSent(false)} className="mt-4 btn-green text-sm">
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 space-y-4">
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">{t('contact.name')} *</label>
                    <input {...register('name')} placeholder="Your full name" className={`input-field ${errors.name ? 'error' : ''}`} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">{t('contact.email_field')} *</label>
                    <input {...register('email')} type="email" placeholder="your@email.com" className={`input-field ${errors.email ? 'error' : ''}`} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">{t('contact.mobile')} *</label>
                    <input {...register('mobile')} type="tel" placeholder="10-digit mobile" className={`input-field ${errors.mobile ? 'error' : ''}`} maxLength={10} />
                    {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">{t('contact.message')} *</label>
                    <textarea {...register('message')} rows={5} placeholder="Write your message..." className={`input-field resize-none ${errors.message ? 'error' : ''}`} />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  <button type="submit" disabled={loading} className="btn-patriotic w-full flex items-center justify-center gap-2 disabled:opacity-60">
                    {loading ? <><div className="spinner w-4 h-4" /> Sending...</> : t('contact.send')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
