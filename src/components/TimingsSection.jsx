"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function TimingsSection({ id = "timings" }) {
  const { t } = useLanguage();

  const timings = [
    {
      label: t("Morning Pooja", "ಬೆಳಿಗ್ಗೆ ಪೂಜೆ", "सुबह की पूजा"),
      time: "06:30 AM & 08:00 AM",
      desc: t("Starting with daily rituals and spiritual awakening.", "ದಿನಚರಿಯ ವಿಧಿವಿಧಾನಗಳು ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಜಾಗೃತಿಯೊಂದಿಗೆ ಶರು.", "दैनिक अनुष्ठानों और आध्यात्मिक जागृति के साथ शुरू।")
    },
    {
      label: t("Maha Pooja", "ಮಹಾ ಪೂಜೆ", "महा पूजा"),
      time: "12:30 PM",
      desc: t("The grand noon offering and spiritual peak.", "ಮಧ್ಯಾಹ್ನದ ಭವ್ಯ ಅರ್ಪಣೆ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಪರಮಾವಧಿ.", "दोपहर का भव्य अर्पण और आध्यात्मिक शिखर।")
    },
    {
      label: t("Night Pooja", "ರಾತ್ರಿ ಪೂಜೆ", "रात की पूजा"),
      time: "07:30 PM",
      desc: t("Closing rituals and divine evening peace.", "ದಿನದ ಮುಕ್ತಾಯದ ವಿಧಿವಿಧಾನಗಳು ಮತ್ತು ದೈವಿಕ ಸಂಜೆ ಶಾಂತಿ.", "समापन अनुष्ठान और दिव्य शाम की शांति।")
    }
  ];

  return (
    <section id={id} className="py-15 px-4 sm:px-6 lg:px-8 bg-[var(--color-cream)] w-full scroll-mt-20">
      <div className="text-center mb-16">
        <div className="relative inline-block mb-4">
          <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-[0.05] pointer-events-none select-none font-serif -z-0">
            ॐ
          </span>
          <span className="relative z-10 text-[var(--color-saffron)] font-bold uppercase text-sm block">
            {t("||  Timings  ||", "||  ಸಮಯ  ||", "||  समय  ||")}
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-6">{t("Pooja Timings", "ಪೂಜಾ ಸಮಯ", "पूजा समय")}</h2>
          <div className="w-24 h-1 bg-[var(--color-saffron)]/80 mx-auto"></div>
        </div>
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
          {timings.map((item, index) => (
            <div 
              key={index} 
              className={`flex flex-col items-center md:items-start text-center md:text-left px-8 md:px-12 ${
                index !== 0 ? "md:border-l border-gray-100" : ""
              }`}
            >
              <h3 className="text-4xl lg:text-4xl font-sm text-[var(--color-text-dark)] mb-6 font-sans">
                {item.time}
              </h3>
              
              <div className="space-y-3">
                <span className="text-xs uppercase font-medium text-[var(--color-saffron)] block">
                  {item.label}
                </span>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[250px]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 text-center px-4">
        <div className="inline-block px-6 py-2 rounded-full bg-gray-50 border border-gray-100 italic text-gray-400 text-[10px] uppercase tracking-widest">
          {t(
            "* Timings may vary during special festivals and auspicious days.",
            "* ವಿಶೇಷ ಹಬ್ಬಗಳು ಮತ್ತು ಶುಭ ದಿನಗಳಲ್ಲಿ ಸಮಯ ಬದಲಾಗಬಹುದು.",
            "* विशेष त्योहारों और शुभ दिनों के दौरान समय बदल सकता है।"
          )}
        </div>
      </div>
    </section>
  );
}
