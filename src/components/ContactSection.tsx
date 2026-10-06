import React, { useState } from 'react';
import { Mail, Linkedin, Facebook, Copy, Check, ArrowUpRight, ShieldCheck, Clock, MapPin, Send, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';

export const ContactSection: React.FC = () => {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const { language } = useLanguage();
  const t = UI_TEXT[language].contact;

  const email = PERSONAL_INFO.email || 'contact@linhdang.id.vn';
  const phone = PERSONAL_INFO.phone || '0908 122 207';
  const phoneDisplay = PERSONAL_INFO.phoneDisplay || '(+84) 908 122 207';
  const zalo = PERSONAL_INFO.zalo || '0908 122 207';
  const zaloUrl = PERSONAL_INFO.zaloUrl || `https://zalo.me/${phone.replace(/[^0-9]/g, '')}`;
  const linkedinUrl = 'https://www.linkedin.com';
  const facebookUrl = 'https://www.facebook.com';

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <section id="lien-he" className="pt-28 pb-20 bg-[#F9FAFB] min-h-[calc(100vh-80px)]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1A17] tracking-tight">
            {t.title}
          </h1>
        </div>

        {/* Email Box */}
        <div className="bg-white border-2 border-[#1C1A17] p-5 sm:p-7 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xs bg-[#F3F4F6] text-[#1C1A17] flex items-center justify-center shrink-0">
                <Mail size={18} className="text-[#995B24]" />
              </div>
              <a
                href={`mailto:${email}`}
                className="text-lg sm:text-xl md:text-2xl font-mono font-bold text-[#1C1A17] hover:text-[#995B24] transition-colors truncate block"
                title={`Email: ${email}`}
              >
                {email}
              </a>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(email, 'email')}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-white text-[#1C1A17] hover:bg-gray-50 border border-[#D1D5DB] rounded-xs transition-all cursor-pointer shadow-2xs"
                title={copiedType === 'email' ? t.copied : t.copyEmail}
              >
                {copiedType === 'email' ? (
                  <>
                    <Check size={15} className="text-emerald-600" />
                    <span className="text-emerald-600 font-bold">{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} />
                    <span>{t.copyEmail}</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[#1C1A17] hover:bg-[#322F2A] text-white border border-[#1C1A17] rounded-xs transition-all"
                title={t.openMailClient}
              >
                <Send size={15} />
                <span>{t.openMailClient}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Channels: Phone, Zalo, LinkedIn, Facebook */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Phone */}
          <div
            id="contact-link-phone"
            className="p-5 bg-white border border-[#E5E7EB] hover:border-[#1C1A17] hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xs bg-[#F3F4F6] text-[#1C1A17] flex items-center justify-center shrink-0">
                <Phone size={18} className="text-[#995B24]" />
              </div>
              <div className="min-w-0">
                <span className="text-xs uppercase font-bold text-[#6B7280] tracking-wider block">
                  {t.phoneLabel}
                </span>
                <a
                  href={`tel:${phone}`}
                  className="text-base font-bold font-mono text-[#1C1A17] hover:text-[#995B24] transition-colors truncate block"
                  title={t.callPhone}
                >
                  {phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-[#F3F4F6]">
              <a
                href={`tel:${phone}`}
                className="flex-1 text-center py-1.5 px-2 bg-[#1C1A17] hover:bg-[#322F2A] text-white rounded-xs text-xs font-semibold transition-all"
              >
                {t.callPhone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(phone, 'phone')}
                className="p-1.5 text-[#4B5563] hover:text-[#1C1A17] bg-[#F9FAFB] hover:bg-gray-100 border border-[#E5E7EB] rounded-xs transition-all cursor-pointer"
                title={copiedType === 'phone' ? t.copiedPhone : t.copyPhone}
              >
                {copiedType === 'phone' ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* Zalo */}
          <div
            id="contact-link-zalo"
            className="p-5 bg-white border border-[#E5E7EB] hover:border-[#0068FF] hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xs bg-[#EBF3FF] text-[#0068FF] flex items-center justify-center shrink-0 font-bold text-xs tracking-wider">
                Zalo
              </div>
              <div className="min-w-0">
                <span className="text-xs uppercase font-bold text-[#6B7280] tracking-wider block">
                  {t.zaloLabel}
                </span>
                <a
                  href={zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold font-mono text-[#1C1A17] hover:text-[#0068FF] transition-colors truncate block"
                  title={t.chatZalo}
                >
                  {zalo}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-[#F3F4F6]">
              <a
                href={zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-1.5 px-2 bg-[#0068FF] hover:bg-[#0052CC] text-white rounded-xs text-xs font-semibold transition-all flex items-center justify-center gap-1"
              >
                <span>{t.chatZalo}</span>
                <ArrowUpRight size={13} />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(zalo, 'zalo')}
                className="p-1.5 text-[#4B5563] hover:text-[#1C1A17] bg-[#F9FAFB] hover:bg-gray-100 border border-[#E5E7EB] rounded-xs transition-all cursor-pointer"
                title={copiedType === 'zalo' ? t.copiedPhone : t.copyPhone}
              >
                {copiedType === 'zalo' ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            id="contact-link-linkedin"
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 bg-white border border-[#E5E7EB] hover:border-[#0A66C2] hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xs bg-[#F0F6FC] text-[#0A66C2] flex items-center justify-center group-hover:bg-[#0A66C2] group-hover:text-white transition-colors shrink-0">
                  <Linkedin size={20} />
                </div>
                <div>
                  <span className="text-base font-bold text-[#1C1A17] group-hover:text-[#0A66C2] transition-colors block">
                    LinkedIn
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-[#9CA3AF] group-hover:text-[#0A66C2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div className="pt-2 border-t border-[#F3F4F6] text-xs text-[#6B7280] group-hover:text-[#0A66C2] transition-colors font-medium flex items-center justify-between">
              <span>linkedin.com</span>
              <span>→</span>
            </div>
          </a>

          {/* Facebook */}
          <a
            id="contact-link-facebook"
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 bg-white border border-[#E5E7EB] hover:border-[#1877F2] hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xs bg-[#E7F3FF] text-[#1877F2] flex items-center justify-center group-hover:bg-[#1877F2] group-hover:text-white transition-colors shrink-0">
                  <Facebook size={20} />
                </div>
                <div>
                  <span className="text-base font-bold text-[#1C1A17] group-hover:text-[#1877F2] transition-colors block">
                    Facebook
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-[#9CA3AF] group-hover:text-[#1877F2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div className="pt-2 border-t border-[#F3F4F6] text-xs text-[#6B7280] group-hover:text-[#1877F2] transition-colors font-medium flex items-center justify-between">
              <span>facebook.com</span>
              <span>→</span>
            </div>
          </a>
        </div>

        {/* Working Guidelines / Commitments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-5 bg-white border border-[#E5E7EB] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] text-[#1C1A17] flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <h4 className="text-sm font-bold text-[#1C1A17]">{t.ndaTitle}</h4>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              {t.ndaDesc}
            </p>
          </div>

          <div className="p-5 bg-white border border-[#E5E7EB] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] text-[#1C1A17] flex items-center justify-center">
              <Clock size={18} />
            </div>
            <h4 className="text-sm font-bold text-[#1C1A17]">{t.responseCommitmentTitle}</h4>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              {t.responseCommitmentDesc}
            </p>
          </div>

          <div className="p-5 bg-white border border-[#E5E7EB] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] text-[#1C1A17] flex items-center justify-center">
              <MapPin size={18} />
            </div>
            <h4 className="text-sm font-bold text-[#1C1A17]">{t.workLocationTitle}</h4>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              {t.workLocationDesc}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

