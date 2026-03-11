import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, Calendar, FileText, Briefcase } from 'lucide-react';

interface FormationEnrollment {
  id: number;
  formation_id: number;
  payment_method: string;
  payment_status: string;
  amount: number;
  created_at: string;
}

interface EventEnrollment {
  id: number;
  event_id: number;
  payment_method: string;
  payment_status: string;
  amount: number;
  created_at: string;
}

interface QuoteRequest {
  id: number;
  service_id: number;
  description: string;
  status: string;
  created_at: string;
}

interface CareerApplication {
  id: number;
  position: string;
  status: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  paid: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  reviewed: 'bg-blue-100 text-blue-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  accepted: 'bg-green-100 text-green-800',
};

export default function DashboardPage() {
  const { t } = useI18n();
  const { user, login } = useAuth();
  const [formationEnrollments, setFormationEnrollments] = useState<FormationEnrollment[]>([]);
  const [eventEnrollments, setEventEnrollments] = useState<EventEnrollment[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [applications, setApplications] = useState<CareerApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      try {
        const [fRes, eRes, qRes, aRes] = await Promise.all([
          client.entities.formation_enrollments.query({ sort: '-created_at', limit: 20 }),
          client.entities.event_enrollments.query({ sort: '-created_at', limit: 20 }),
          client.entities.quote_requests.query({ sort: '-created_at', limit: 20 }),
          client.entities.career_applications.query({ sort: '-created_at', limit: 20 }),
        ]);
        setFormationEnrollments(fRes.data?.items || []);
        setEventEnrollments(eRes.data?.items || []);
        setQuotes(qRes.data?.items || []);
        setApplications(aRes.data?.items || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">{t('Tableau de bord', 'Dashboard')}</h1>
          <p className="text-muted-foreground mb-6">
            {t('Connectez-vous pour accéder à votre tableau de bord.', 'Login to access your dashboard.')}
          </p>
          <Button onClick={login}>{t('Se connecter', 'Login')}</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">{t('Tableau de bord', 'Dashboard')}</h1>
          <p className="text-muted-foreground mb-8">
            {t('Gérez vos inscriptions, devis et candidatures.', 'Manage your enrollments, quotes and applications.')}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <GraduationCap className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">{formationEnrollments.length}</p>
                  <p className="text-xs text-muted-foreground">{t('Formations', 'Training')}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <Calendar className="h-8 w-8 text-cyan-600" />
                <div>
                  <p className="text-2xl font-bold">{eventEnrollments.length}</p>
                  <p className="text-xs text-muted-foreground">{t('Événements', 'Events')}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <FileText className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{quotes.length}</p>
                  <p className="text-xs text-muted-foreground">{t('Devis', 'Quotes')}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <Briefcase className="h-8 w-8 text-purple-600" />
                <div>
                  <p className="text-2xl font-bold">{applications.length}</p>
                  <p className="text-xs text-muted-foreground">{t('Candidatures', 'Applications')}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="formations">
            <TabsList className="grid grid-cols-4 w-full max-w-lg">
              <TabsTrigger value="formations">{t('Formations', 'Training')}</TabsTrigger>
              <TabsTrigger value="events">{t('Événements', 'Events')}</TabsTrigger>
              <TabsTrigger value="quotes">{t('Devis', 'Quotes')}</TabsTrigger>
              <TabsTrigger value="career">{t('Carrières', 'Careers')}</TabsTrigger>
            </TabsList>

            <TabsContent value="formations" className="mt-6">
              {loading ? (
                <p className="text-muted-foreground">{t('Chargement...', 'Loading...')}</p>
              ) : formationEnrollments.length === 0 ? (
                <p className="text-muted-foreground">{t('Aucune inscription.', 'No enrollments.')}</p>
              ) : (
                <div className="space-y-3">
                  {formationEnrollments.map((e) => (
                    <Card key={e.id}>
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">Formation #{e.formation_id}</p>
                          <p className="text-sm text-muted-foreground">
                            {e.payment_method} • {e.amount?.toLocaleString()} XAF
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {e.created_at && new Date(e.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={statusColors[e.payment_status] || 'bg-gray-100 text-gray-800'}>
                          {e.payment_status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="events" className="mt-6">
              {loading ? (
                <p className="text-muted-foreground">{t('Chargement...', 'Loading...')}</p>
              ) : eventEnrollments.length === 0 ? (
                <p className="text-muted-foreground">{t('Aucune inscription.', 'No registrations.')}</p>
              ) : (
                <div className="space-y-3">
                  {eventEnrollments.map((e) => (
                    <Card key={e.id}>
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">Event #{e.event_id}</p>
                          <p className="text-sm text-muted-foreground">
                            {e.payment_method} • {e.amount?.toLocaleString()} XAF
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {e.created_at && new Date(e.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={statusColors[e.payment_status] || 'bg-gray-100 text-gray-800'}>
                          {e.payment_status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="quotes" className="mt-6">
              {loading ? (
                <p className="text-muted-foreground">{t('Chargement...', 'Loading...')}</p>
              ) : quotes.length === 0 ? (
                <p className="text-muted-foreground">{t('Aucune demande de devis.', 'No quote requests.')}</p>
              ) : (
                <div className="space-y-3">
                  {quotes.map((q) => (
                    <Card key={q.id}>
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">{t('Devis', 'Quote')} #{q.id}</p>
                          <p className="text-sm text-muted-foreground line-clamp-1">{q.description}</p>
                          <p className="text-xs text-muted-foreground">
                            {q.created_at && new Date(q.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={statusColors[q.status] || 'bg-gray-100 text-gray-800'}>
                          {q.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="career" className="mt-6">
              {loading ? (
                <p className="text-muted-foreground">{t('Chargement...', 'Loading...')}</p>
              ) : applications.length === 0 ? (
                <p className="text-muted-foreground">{t('Aucune candidature.', 'No applications.')}</p>
              ) : (
                <div className="space-y-3">
                  {applications.map((a) => (
                    <Card key={a.id}>
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">{a.position}</p>
                          <p className="text-xs text-muted-foreground">
                            {a.created_at && new Date(a.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={statusColors[a.status] || 'bg-gray-100 text-gray-800'}>
                          {a.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
}