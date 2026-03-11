import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Shield, Cloud, Code, Users, Award, Zap } from 'lucide-react';

interface Service {
  id: number;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  icon: string;
}

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="h-8 w-8" />,
  cloud: <Cloud className="h-8 w-8" />,
  code: <Code className="h-8 w-8" />,
  default: <Zap className="h-8 w-8" />,
};

export default function HomePage() {
  const { t } = useI18n();
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await client.entities.services.query({ limit: 6 });
        setServices(res.data?.items || []);
      } catch (e) {
        console.error('Failed to fetch services:', e);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://mgx-backend-cdn.metadl.com/generate/images/300711/2026-03-10/5f5fae6f-1964-4010-9e69-ca10e7f73ed1.png"
            alt="IT Office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-32 lg:py-40">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm mb-6 border border-blue-500/30">
              <Zap className="h-3 w-3" />
              {t('Solutions IT Innovantes', 'Innovative IT Solutions')}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {t(
                'Transformez votre entreprise avec la technologie',
                'Transform your business with technology'
              )}
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-xl">
              {t(
                'Services informatiques, formations professionnelles et événements tech pour propulser votre croissance.',
                'IT services, professional training and tech events to propel your growth.'
              )}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Link to="/services">
                  {t('Nos Services', 'Our Services')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-slate-500 text-white hover:bg-white/10">
                <Link to="/contact">
                  {t('Nous Contacter', 'Contact Us')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '150+', label: t('Projets Réalisés', 'Projects Completed') },
              { value: '50+', label: t('Clients Satisfaits', 'Satisfied Clients') },
              { value: '1000+', label: t('Personnes Formées', 'People Trained') },
              { value: '10+', label: t("Années d'Expérience", 'Years of Experience') },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              {t('Nos Services', 'Our Services')}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t(
                'Des solutions technologiques complètes pour répondre à tous vos besoins.',
                'Complete technology solutions to meet all your needs.'
              )}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mb-4">
                    {iconMap[service.icon] || iconMap.default}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t(service.title_fr, service.title_en)}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {t(service.description_fr, service.description_en)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link to="/services">
                {t('Voir tous les services', 'View all services')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Formations CTA */}
            <div className="relative rounded-2xl overflow-hidden group">
              <img
                src="https://mgx-backend-cdn.metadl.com/generate/images/300711/2026-03-10/6231ffa8-a80d-4465-a542-a03fe0c0eab8.png"
                alt="Formations"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {t('Formations Professionnelles', 'Professional Training')}
                  </h3>
                  <p className="text-slate-300 text-sm mb-4">
                    {t(
                      'Développez vos compétences avec nos formations certifiantes.',
                      'Develop your skills with our certified training programs.'
                    )}
                  </p>
                  <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Link to="/formations">{t('Découvrir', 'Discover')}</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Events CTA */}
            <div className="relative rounded-2xl overflow-hidden group">
              <img
                src="https://mgx-backend-cdn.metadl.com/generate/images/300711/2026-03-10/26ffe17d-e3aa-472a-bad7-bfe0570558be.png"
                alt="Events"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {t('Événements Tech', 'Tech Events')}
                  </h3>
                  <p className="text-slate-300 text-sm mb-4">
                    {t(
                      'Participez à nos conférences et ateliers technologiques.',
                      'Attend our technology conferences and workshops.'
                    )}
                  </p>
                  <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Link to="/events">{t('Voir les événements', 'View events')}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              {t('Pourquoi Nous Choisir', 'Why Choose Us')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="h-8 w-8" />,
                title: t('Expertise Certifiée', 'Certified Expertise'),
                desc: t(
                  'Une équipe de professionnels certifiés avec plus de 10 ans d\'expérience.',
                  'A team of certified professionals with over 10 years of experience.'
                ),
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: t('Support 24/7', '24/7 Support'),
                desc: t(
                  'Un accompagnement personnalisé et un support technique disponible en permanence.',
                  'Personalized guidance and technical support available at all times.'
                ),
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: t('Sécurité Garantie', 'Guaranteed Security'),
                desc: t(
                  'Des solutions sécurisées conformes aux standards internationaux.',
                  'Secure solutions compliant with international standards.'
                ),
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t('Prêt à démarrer votre projet ?', 'Ready to start your project?')}
          </h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            {t(
              'Contactez-nous dès aujourd\'hui pour discuter de vos besoins et obtenir un devis gratuit.',
              'Contact us today to discuss your needs and get a free quote.'
            )}
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">
              {t('Demander un devis', 'Request a quote')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}