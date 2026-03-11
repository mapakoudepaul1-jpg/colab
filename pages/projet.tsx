import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Project {
  id: number;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  image_url: string;
  category: string;
  client_name: string;
  completion_date: string;
}

export default function ProjectsPage() {
  const { t } = useI18n();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await client.entities.projects.query({ limit: 20 });
        setProjects(res.data?.items || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">{t('Nos Projets', 'Our Projects')}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t(
              'Découvrez nos réalisations et projets technologiques.',
              'Discover our achievements and technology projects.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse"><CardContent className="p-6 h-48" /></Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                  {project.image_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={project.image_url}
                        alt={t(project.title_fr, project.title_en)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      {project.category && <Badge variant="secondary">{project.category}</Badge>}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {t(project.title_fr, project.title_en)}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                      {t(project.description_fr, project.description_en)}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      {project.client_name && <span>{t('Client:', 'Client:')} {project.client_name}</span>}
                      {project.completion_date && <span>{project.completion_date}</span>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}