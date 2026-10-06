import React from 'react';
import avatarImg from '../assets/images/regenerated_image_1791317221539.png';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';

interface ProfileBannerProps {
  avatarUrl?: string;
}

export const ProfileBanner: React.FC<ProfileBannerProps> = ({
  avatarUrl = avatarImg,
}) => {
  const { language } = useLanguage();
  const t = UI_TEXT[language].profileBanner;

  return (
    <div id="profile-banner-component" className="w-full">
      {/* Visual Header Profile Banner */}
      <div className="w-full max-w-5xl mx-auto overflow-hidden bg-white border border-[#E5E7EB] shadow-xs">
        {/* Top Solid Black Bar - shown in English view */}
        {language !== 'vi' && (
          <div className="h-6 sm:h-7 bg-[#000000] w-full" />
        )}

        {/* Main Content: Square Left Picture, Right Content */}
        <div className="flex flex-col md:flex-row items-stretch min-h-[220px] sm:min-h-[260px]">
          
          {/* LEFT SECTION: Full square picture, no circle */}
          <div className="w-full md:w-[260px] lg:w-[280px] aspect-square relative flex-shrink-0 overflow-hidden bg-[#2B2A27] border-b md:border-b-0 md:border-r border-[#E5E7EB]">
            <img
              src={avatarUrl}
              alt={t.altText}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = '/avatar.jpg';
              }}
            />
          </div>

          {/* RIGHT SECTION: Education Information in Vietnamese, Name Annotations in English */}
          {language === 'vi' ? (
            <div className="w-full md:flex-1 bg-white flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-8 md:py-6">
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#995B24] font-semibold block">
                    {t.educationBadge}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E5E7EB] space-y-3">
                  {t.education?.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#2B2A27]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#995B24] mt-2 shrink-0" />
                      <span className="leading-relaxed font-medium whitespace-pre-line">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full md:flex-1 bg-white flex items-center justify-center px-4 sm:px-10 lg:px-12 py-8 md:py-0 overflow-x-auto">
              <div className="inline-flex items-start gap-3 sm:gap-4 select-none shrink-0 py-4">
                
                {/* Last Name Group: ĐẶNG THỊ */}
                <div className="flex flex-col items-center">
                  <span className="text-xs sm:text-sm text-[#4B5563] font-medium tracking-tight mb-0.5">
                    {t.lastName}
                  </span>
                  <div className="flex items-center w-full my-1.5 px-0.5">
                    <span className="w-[1px] h-2 bg-[#4B5563] shrink-0" />
                    <span className="flex-1 h-[1px] bg-[#4B5563]" />
                    <span className="w-[1px] h-2 bg-[#4B5563] shrink-0" />
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 pt-1">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black whitespace-nowrap leading-none">
                      ĐẶNG
                    </span>
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black whitespace-nowrap leading-none">
                      THỊ
                    </span>
                  </div>
                </div>

                {/* First Name Group: TUYẾT LINH */}
                <div className="flex flex-col items-center">
                  <span className="text-xs sm:text-sm text-[#4B5563] font-medium tracking-tight mb-0.5">
                    {t.firstName}
                  </span>
                  <div className="flex items-center w-full my-1.5 px-0.5">
                    <span className="w-[1px] h-2 bg-[#4B5563] shrink-0" />
                    <span className="flex-1 h-[1px] bg-[#4B5563]" />
                    <span className="w-[1px] h-2 bg-[#4B5563] shrink-0" />
                  </div>
                  
                  <div className="flex items-start gap-3 sm:gap-4 pt-1">
                    {/* TUYẾT */}
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black whitespace-nowrap leading-none">
                      TUYẾT
                    </span>

                    {/* LINH + Preferred name dimension line underneath */}
                    <div className="flex flex-col items-center">
                      <span className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#16325C] whitespace-nowrap leading-none">
                        LINH
                      </span>
                      <div className="flex items-center w-full mt-2 mb-1 px-0.5">
                        <span className="w-[1px] h-2 bg-[#16325C] shrink-0" />
                        <span className="flex-1 h-[1px] bg-[#16325C]" />
                        <span className="w-[1px] h-2 bg-[#16325C] shrink-0" />
                      </div>
                      <span className="text-xs sm:text-[13px] text-[#16325C] font-medium tracking-tight whitespace-nowrap">
                        {t.preferredName}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

