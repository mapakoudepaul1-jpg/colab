import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Shield, Cloud, Code, Zap, Send } from 'lucide-react';

interface Service {
  id: number;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  icon: string;
  price_range: string;
  image_url: string;
}

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="h-10 w-10" />,
  cloud: <Cloud className="h-10 w-10" />,
  code: <Code className="h-10 w-10" />,
  default: <Zap className="h-10 w-10" />,
};

export default function ServicesPage() {
  const { t } = useI18n();
  const { user, login } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    description: '',
    budget: '',
  });

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await client.entities.services.query({ limit: 20 });
        setServices(res.data?.items || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleQuoteRequest = async () => {
    if (!user) {
      login();
      return;
    }
    if (!form.name || !form.email || !form.description) {
      toast.error(t('Veuillez remplir les champs obligatoires', 'Please fill required fields'));
      return;
    }
    setSubmitting(true);
    try {
      await client.entities.quote_requests.create({
        data: {
          service_id: selectedService?.id || 0,
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          description: form.description,
          budget: form.budget,
          status: 'pending',
        },
      });
      toast.success(t('Demande de devis envoyée !', 'Quote request sent!'));
      setDialogOpen(false);
      setForm({ name: '', email: '', phone: '', company: '', description: '', budget: '' });
    } catch (e) {
      toast.error(t('Erreur lors de l\'envoi', 'Error sending request'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img
            src="https://mgx-backend-cdn.metadl.com/generate/images/300711/2026-03-10/4a69cdf8-a306-4b46-9129-2a04b4765327.png"
            alt="Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            {t('Nos Services', 'Our Services')}
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            {t(
              'Des solutions technologiques sur mesure pour accompagner votre transformation digitale.',
              'Custom technology solutions to support your digital transformation.'
            )}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6 h-48" />
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <Card key={service.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="h-14 w-14 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mb-2">
                      {iconMap[service.icon] || iconMap.default}
                    </div>
                    <CardTitle className="text-lg">
                      {t(service.title_fr, service.title_en)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {t(service.description_fr, service.description_en)}
                    </p>
                    {service.price_range && (
                      <p className="text-sm font-medium text-blue-600 mb-4">{service.price_range}</p>
                    )}
                    <Dialog open={dialogOpen && selectedService?.id === service.id} onOpenChange={(open) => {
                      setDialogOpen(open);
                      if (open) setSelectedService(service);
                    }}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                          <Send className="mr-2 h-4 w-4" />
                          {t('Demander un devis', 'Request a quote')}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {t('Demande de devis', 'Quote Request')} - {t(service.title_fr, service.title_en)}
                          </DialogTitle>
                        </DialogHeader>
                        {!user ? (
                          <div className="text-center py-6">
                            <p className="mb-4 text-muted-foreground">
                              {t('Connectez-vous pour envoyer une demande.', 'Login to send a request.')}
                            </p>
                            <Button onClick={login}>{t('Se connecter', 'Login')}</Button>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div>
                              <Label>{t('Nom *', 'Name *')}</Label>
                              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                            </div>
                            <div>
                              <Label>Email *</Label>
                              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                            </div>
                            <div>
                              <Label>{t('Téléphone', 'Phone')}</Label>
                              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                            </div>
                            <div>
                              <Label>{t('Entreprise', 'Company')}</Label>
                              <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                            </div>
                            <div>
                              <Label>{t('Description du projet *', 'Project description *')}</Label>
                              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
                            </div>
                            <div>
                              <Label>Budget</Label>
                              <Input value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="e.g. 500,000 - 1,000,000 XAF" />
                            </div>
                            <Button onClick={handleQuoteRequest} disabled={submitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                              {submitting ? t('Envoi...', 'Sending...') : t('Envoyer', 'Send')}
                            </Button>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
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