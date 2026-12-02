import PracticeCollectionBankPage from "@/components/bank-soal/PracticeCollectionBankPage";
import PerbandinganUmumPage from "@/pages/tugas-latihan-mandiri/perbandingan/PerbandinganUmumPage";
import PerbandinganBertingkatPage from "@/pages/tugas-latihan-mandiri/perbandingan/PerbandinganBertingkatPage";
import PerbandinganSenilaiPage from "@/pages/tugas-latihan-mandiri/perbandingan/PerbandinganSenilaiPage";
import PerbandinganSkalaPage from "@/pages/tugas-latihan-mandiri/perbandingan/PerbandinganSkalaPage";
import PerbandinganCampuranPage from "@/pages/tugas-latihan-mandiri/perbandingan/PerbandinganCampuranPage";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { PERBANDINGAN_TRANSLATIONS } from "./PerbandinganTranslations";

const sectionPages = [
  ["general", PerbandinganUmumPage],
  ["compound", PerbandinganBertingkatPage],
  ["direct", PerbandinganSenilaiPage],
  ["scale", PerbandinganSkalaPage],
  ["mixed", PerbandinganCampuranPage],
] as const;

export default function PerbandinganPage() {
  const { language } = useLanguage();
  const translations = pickLang(PERBANDINGAN_TRANSLATIONS, language);

  return (
    <PracticeCollectionBankPage
      title={translations.title}
      subtitle={translations.subtitle}
      uiText={translations}
      sections={sectionPages.map(([key, Page]) => ({
        label: translations.sections[key],
        Page,
      }))}
    />
  );
}
