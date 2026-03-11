import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

export default function PaymentSuccessPage() {
  const { t } = useI18n();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const type = searchParams.get('type');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      setMessage(t('Session de paiement invalide.', 'Invalid payment session.'));
      return;
    }

    const verify = async () => {
      try {
        const res = await client.apiCall.invoke({
          url: '/api/v1/payment/verify',
          method: 'POST',
          data: { session_id: sessionId },
        });
        const data = res.data;
        if (data.status === 'paid') {
          setStatus('success');
          setMessage(
            t(
              'Votre paiement a été confirmé. Merci pour votre inscription !',
              'Your payment has been confirmed. Thank you for your enrollment!'
            )
          );
        } else {
          setStatus('error');
          setMessage(
            t(
              `Statut du paiement: ${data.payment_status}`,
              `Payment status: ${data.payment_status}`
            )
          );
        }
      } catch (e) {
        setStatus('error');
        setMessage(t('Erreur lors de la vérification du paiement.', 'Error verifying payment.'));
      }
    };
    verify();
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-20 flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            {status === 'loading' && (
              <>
                <Loader2 className="h-16 w-16 text-blue-600 animate-spin mx-auto mb-4" />
                <h2 className="text-xl font-bold mb-2">
                  {t('Vérification du paiement...', 'Verifying payment...')}
                </h2>
              </>
            )}
            {status === 'success' && (
              <>
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-xl font-bold mb-2 text-green-600">
                  {t('Paiement réussi !', 'Payment successful!')}
                </h2>
                <p className="text-muted-foreground mb-6">{message}</p>
                <div className="flex gap-3 justify-center">
                  <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Link to="/dashboard">{t('Mon tableau de bord', 'My dashboard')}</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/">{t('Accueil', 'Home')}</Link>
                  </Button>
                </div>
              </>
            )}
            {status === 'error' && (
              <>
                <XCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
                <h2 className="text-xl font-bold mb-2 text-red-600">
                  {t('Problème de paiement', 'Payment issue')}
                </h2>
                <p className="text-muted-foreground mb-6">{message}</p>
                <Button asChild variant="outline">
                  <Link to="/">{t('Retour à l\'accueil', 'Back to home')}</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}