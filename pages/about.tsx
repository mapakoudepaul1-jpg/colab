import { useI18n } from '@/lib/i18n';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Heart, Users, Award, Globe } from 'lucide-react';

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">{t('À Propos', 'About Us')}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t(
              'Découvrez TechPro Solutions, votre partenaire technologique de confiance.',
              'Discover TechPro Solutions, your trusted technology partner.'
            )}
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('Notre Mission', 'Our Mission')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t(
                    'Fournir des solutions technologiques innovantes et accessibles pour accompagner la transformation digitale des entreprises africaines.',
                    'Provide innovative and accessible technology solutions to support the digital transformation of African businesses.'
                  )}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('Notre Vision', 'Our Vision')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t(
                    'Devenir le leader des services IT en Afrique centrale, reconnu pour l\'excellence et l\'innovation.',
                    'Become the leader in IT services in Central Africa, recognized for excellence and innovation.'
                  )}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('Nos Valeurs', 'Our Values')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t(
                    'Innovation, intégrité, excellence, collaboration et engagement envers nos clients et communautés.',
                    'Innovation, integrity, excellence, collaboration and commitment to our clients and communities.'
                  )}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">{t('Notre Équipe', 'Our Team')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Jean-Pierre K.', role: t('Directeur Général', 'CEO'), icon: <Users className="h-8 w-8" /> },
              { name: 'Marie N.', role: t('Directrice Technique', 'CTO'), icon: <Award className="h-8 w-8" /> },
              { name: 'Paul M.', role: t('Chef de Projets', 'Project Manager'), icon: <Target className="h-8 w-8" /> },
              { name: 'Aïcha D.', role: t('Responsable Formation', 'Training Lead'), icon: <Globe className="h-8 w-8" /> },
            ].map((member) => (
              <Card key={member.name} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 text-white">
                    {member.icon}
                  </div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>  
        </div>
      </section>

      <Footer />
    </div>
  );
}