import { Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">TP</span>
              </div>
              <span className="font-bold text-lg text-white">TechPro Solutions</span>
            </div>
            <p className="text-sm text-slate-400">
              {t(
                "Votre partenaire technologique de confiance pour des solutions IT innovantes.",
                "Your trusted technology partner for innovative IT solutions."
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('Liens rapides', 'Quick Links')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">{t('Services', 'Services')}</Link></li>
              <li><Link to="/formations" className="hover:text-white transition-colors">{t('Formations', 'Training')}</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">{t('Événements', 'Events')}</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">{t('Projets', 'Projects')}</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('Entreprise', 'Company')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">{t('À propos', 'About')}</Link></li>
              <li><Link to="/career" className="hover:text-white transition-colors">{t('Carrières', 'Careers')}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-400 shrink-0" />
                <span>Douala, Cameroun</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                <span>+237 6XX XXX XXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <span>contact@techpro.cm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-500">
          <p>© 2026 TechPro Solutions. {t('Tous droits réservés.', 'All rights reserved.')}</p>
        </div>
      </div>
    </footer>
  );
}