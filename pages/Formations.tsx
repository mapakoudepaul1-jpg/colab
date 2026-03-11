import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { Calendar, Clock, Users, CreditCard } from 'lucide-react';

interface Formation {
  id: number;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  image_url: string;
  price: number;
  currency: string;
  duration: string;
  start_date: string;
  max_participants: number;
}

export default function FormationsPage() {
  const { t } = useI18n();
  const { user, login } = useAuth();
  const [formations, setFormations] = useState<Formation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFormation, setSelectedFormation] = useState<Formation | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('visa');
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    const fetchFormations = async () => {
      try {
        const res = await client.entities.formations.query({ limit: 20 });
        setFormations(res.data?.items || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchFormations();
  }, []);

  const handleEnroll = async () => {
    if (!user) {
      login();
      return;
    }
    if (!selectedFormation) return;
    setEnrolling(true);
    try {
      const res = await client.apiCall.invoke({
        url: '/api/v1/payment/formation/checkout',
        method: 'POST',
        data: {
          formation_id: selectedFormation.id,
          payment_method: paymentMethod,
        },
      });
      const data = res.data;
      if (data.status === 'redirect' && data.url) {
        client.utils.openUrl(data.url);
      } else {
        toast.success(
          t(
            'Inscription enregistrée ! Paiement en attente.',
            'Enrollment registered! Payment pending.'
          )
        );
        setDialogOpen(false);
      }
    } catch (e: any) {
      const detail = e?.data?.detail || e?.response?.data?.detail || e?.message || 'Error';
      toast.error(detail);
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative py-20">
        <div className="absolute inset-0">
          <img
            src="https://mgx-backend-cdn.metadl.com/generate/images/300711/2026-03-10/6231ffa8-a80d-4465-a542-a03fe0c0eab8.png"
            alt="Formations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            {t('Nos Formations', 'Our Training Programs')}
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            {t(
              'Développez vos compétences avec nos programmes de formation professionnelle.',
              'Develop your skills with our professional training programs.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse"><CardContent className="p-6 h-64" /></Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {formations.map((formation) => (
                <Card key={formation.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                  {formation.image_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={formation.image_url}
                        alt={t(formation.title_fr, formation.title_en)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t(formation.title_fr, formation.title_en)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {t(formation.description_fr, formation.description_en)}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {formation.duration && (
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {formation.duration}
                        </Badge>
                      )}
                      {formation.start_date && (
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {formation.start_date}
                        </Badge>
                      )}
                      {formation.max_participants && (
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Users className="h-3 w-3" /> Max {formation.max_participants}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-blue-600">
                        {formation.price?.toLocaleString()} {formation.currency || 'XAF'}
                      </span>
                      <Dialog open={dialogOpen && selectedFormation?.id === formation.id} onOpenChange={(open) => {
                        setDialogOpen(open);
                        if (open) setSelectedFormation(formation);
                      }}>
                        <DialogTrigger asChild>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            {t("S'inscrire", 'Enroll')}
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>
                              {t('Inscription', 'Enrollment')} - {t(formation.title_fr, formation.title_en)}
                            </DialogTitle>
                          </DialogHeader>
                          {!user ? (
                            <div className="text-center py-6">
                              <p className="mb-4 text-muted-foreground">
                                {t('Connectez-vous pour vous inscrire.', 'Login to enroll.')}
                              </p>
                              <Button onClick={login}>{t('Se connecter', 'Login')}</Button>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                <p className="font-medium">{t(formation.title_fr, formation.title_en)}</p>
                                <p className="text-2xl font-bold text-blue-600 mt-1">
                                  {formation.price?.toLocaleString()} {formation.currency || 'XAF'}
                                </p>
                              </div>
                              <div>
                                <label className="text-sm font-medium mb-2 block">
                                  <CreditCard className="h-4 w-4 inline mr-1" />
                                  {t('Mode de paiement', 'Payment method')}
                                </label>
                                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="visa">Visa / Carte bancaire</SelectItem>
                                    <SelectItem value="momo">Mobile Money (MoMo)</SelectItem>
                                    <SelectItem value="cash">Cash</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              {paymentMethod === 'momo' && (
                                <p className="text-sm text-amber-600">
                                  {t(
                                    'Vous recevrez les instructions de paiement MoMo par email.',
                                    'You will receive MoMo payment instructions by email.'
                                  )}
                                </p>
                              )}
                              {paymentMethod === 'cash' && (
                                <p className="text-sm text-amber-600">
                                  {t(
                                    'Présentez-vous à nos bureaux pour effectuer le paiement.',
                                    'Visit our offices to make the payment.'
                                  )}
                                </p>
                              )}
                              <Button onClick={handleEnroll} disabled={enrolling} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                                {enrolling
                                  ? t('Traitement...', 'Processing...')
                                  : paymentMethod === 'visa'
                                  ? t('Payer maintenant', 'Pay now')
                                  : t("Confirmer l'inscription", 'Confirm enrollment')}
                              </Button>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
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