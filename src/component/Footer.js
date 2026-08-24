import  "./Footer.css";
import { useTranslation } from 'react-i18next';
export default function Footer() {
    const { i18n } = useTranslation();
  return (
    <div className="footer">
        <footer className="comp">
         {i18n.language === "en" && <p>React Course - Level 4 <span>🧡</span></p>}
            {i18n.language === "ar" && <p dir="rtl">كورس الرياكت - المستوى الرابع <span>🧡</span></p>}
            {i18n.language === "fr" && <p>Cours React - Niveau 4 <span>🧡</span></p>}
        {/* React Course - Level 1 (session 1) */}
  </footer>
    </div>
  )
}
