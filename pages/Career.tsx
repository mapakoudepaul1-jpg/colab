import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { client } from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { Upload, Briefcase } from 'lucide-react';

export default function CareerPage() {
  const { t } = useI18n();
  const { user, login } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    cover_letter: '',
  });

  const handleSubmit = async () => {
    if (!user) {
      login();
      return;
    }
    if (!form.full_name || !form.email || !form.position) {
      toast.error(t('Veuillez remplir les champs obligatoires', 'Please fill required fields'));
      return;
    }
    setSubmitting(true);
    try {
      let cvObjectKey = '';
      if (cvFile) {
        try {
          const uploadRes = await client.storage.upload({
            bucket_name: 'career-documents',
            file: cvFile,
          });
          cvObjectKey = uploadRes.data?.object_key || '';
        } catch (uploadErr) {
          console.error('CV upload failed:', uploadErr);
        }
      }

      await client.entities.career_applications.create({
        data: {
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          position: form.position,
          experience: form.experience,
          cover_letter: form.cover_letter,
          cv_url: cvObjectKey,
          status: 'pending',
        },
      });
      toast.success(t('Candidature envoyée avec succès !', 'Application sent successfully!'));
      setForm({ full_name: '', email: '', phone: '', position: '', experience: '', cover_letter: '' });
      setCvFile(null);
    } catch (e) {
      toast.error(t('Erreur lors de l\'envoi', 'Error sending application'));
    } finally {
      setSubmitting(false);
    }
  };

  const positions = [
    { value: 'developer', label: t('Développeur', 'Developer') },
    { value: 'sysadmin', label: t('Administrateur Système', 'System Administrator') },
    { value: 'network', label: t('Ingénieur Réseau', 'Network Engineer') },
    { value: 'security', label: t('Analyste Sécurité', 'Security Analyst') },
    { value: 'project_manager', label: t('Chef de Projet', 'Project Manager') },
    { value: 'trainer', label: t('Formateur', 'Trainer') },
    { value: 'other', label: t('Autre', 'Other') },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">{t('Carrières', 'Careers')}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t(
              'Rejoignez notre équipe et participez à la transformation digitale de l\'Afrique.',
              'Join our team and participate in the digital transformation of Africa.'
            )}
          </p>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">{t('Postes Ouverts', 'Open Positions')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {[
              { title: t('Développeur Full Stack', 'Full Stack Developer'), type: t('CDI', 'Full-time'), location: 'Douala' },
              { title: t('Ingénieur Cloud', 'Cloud Engineer'), type: t('CDI', 'Full-time'), location: 'Yaoundé' },
              { title: t('Formateur Cybersécurité', 'Cybersecurity Trainer'), type: t('Freelance', 'Freelance'), location: 'Remote' },
            ].map((pos) => (
              <Card key={pos.title} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <Briefcase className="h-8 w-8 text-blue-600 mb-3" />
                  <h3 className="font-semibold mb-1">{pos.title}</h3>
                  <p className="text-sm text-muted-foreground">{pos.type} • {pos.location}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-xl font-bold mb-6">{t('Postuler', 'Apply')}</h2>
              {!user ? (
                <div className="text-center py-8">
                  <p className="mb-4 text-muted-foreground">
                    {t('Connectez-vous pour postuler.', 'Login to apply.')}
                  </p>
                  <Button onClick={login}>{t('Se connecter', 'Login')}</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>{t('Nom complet *', 'Full name *')}</Label>
                      <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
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
                      <Label>{t('Poste souhaité *', 'Desired position *')}</Label>
                      <Select value={form.position} onValueChange={(v) => setForm({ ...form, position: v })}>
                        <SelectTrigger>
                          <SelectValue placeholder={t('Sélectionner', 'Select')} />
                        </SelectTrigger>
                        <SelectContent>
                          {positions.map((p) => (
                            <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label>{t('Années d\'expérience', 'Years of experience')}</Label>
                    <Select value={form.experience} onValueChange={(v) => setForm({ ...form, experience: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('Sélectionner', 'Select')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0-1 {t('an', 'year')}</SelectItem>
                        <SelectItem value="1-3">1-3 {t('ans', 'years')}</SelectItem>
                        <SelectItem value="3-5">3-5 {t('ans', 'years')}</SelectItem>
                        <SelectItem value="5+">5+ {t('ans', 'years')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>{t('Lettre de motivation', 'Cover letter')}</Label>
                    <Textarea
                      value={form.cover_letter}
                      onChange={(e) => setForm({ ...form, cover_letter: e.target.value })}
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label>{t('CV (PDF)', 'Resume (PDF)')}</Label>
                    <div className="mt-1">
                      <label className="flex items-center gap-2 px-4 py-3 border-2 border-dashed rounded-lg cursor-pointer hover:border-blue-400 transition-colors">
                        <Upload className="h-5 w-5 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {cvFile ? cvFile.name : t('Cliquez pour télécharger', 'Click to upload')}
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="hidden"
                          onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                        />
                      </label>
                    </div>
                  </div>
                  <Button onClick={handleSubmit} disabled={submitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {submitting ? t('Envoi...', 'Sending...') : t('Envoyer ma candidature', 'Submit application')}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}