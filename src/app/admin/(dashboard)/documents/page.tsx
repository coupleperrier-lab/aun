import { requireAdmin } from '@/lib/auth';
import { getSettings } from '@/actions/settings';
import { listManualDocuments } from '@/actions/documents';
import DocumentBuilderClient from './DocumentBuilderClient';

export const dynamic = 'force-dynamic';

export default async function AdminDocumentsPage() {
  await requireAdmin();
  const [settings, initialDocuments] = await Promise.all([
    getSettings(),
    listManualDocuments().catch(() => []),
  ]);

  const defaults = {
    companyName:
      settings.BANK_TRANSFER_ACCOUNT_HOLDER ||
      settings.STORE_NAME ||
      'ROULEZ UTILITAIRES',
    companyAddress:
      settings.CONTACT_ADDRESS ||
      settings.FOOTER_ADDRESS_1 ||
      '10 cours La Fayette, 03300 Cusset FRANCE',
    companyEmail:
      settings.CONTACT_EMAIL_DISPLAY ||
      settings.FOOTER_SUPPORT_EMAIL ||
      'info@roulezutilitaire.com',
    companyPhone:
      settings.CONTACT_PHONE ||
      settings.FOOTER_SUPPORT_PHONE ||
      '+33 774367737',
    companyWebsite: 'www.roulezutilitaire.com',
    logoImage: settings.HEADER_LOGO_IMAGE || '',
    bankAccountHolder: settings.BANK_TRANSFER_ACCOUNT_HOLDER || 'ROULEZ UTILITAIRES',
    bankName: settings.BANK_TRANSFER_BANK_NAME || '',
    bankIban: settings.BANK_TRANSFER_IBAN || '',
    bankBic: settings.BANK_TRANSFER_BIC || '',
    defaultTaxRate: Number(settings.DEFAULT_VAT_RATE) || 20,
  };

  return <DocumentBuilderClient defaults={defaults} initialDocuments={initialDocuments} />;
}
