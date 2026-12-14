import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Upload } from 'lucide-react';
import { importOpayStatement, type OpayImportResultDto } from '../services/statementApi';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatDate, formatNaira } from '@/lib/utils';

export default function StatementUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OpayImportResultDto | null>(null);

  async function upload() {
    if (!file) return;
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      setResult(await importOpayStatement(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Upload Statement</h1>
        <p className="text-muted-foreground text-sm">Bring in your OPay history from the PDF statement</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>OPay account statement</CardTitle>
          <CardDescription>
            Any period works. Transactions you have already imported are skipped. The file is read on the
            SmartFund server and is not sent to any AI service.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            type="file"
            accept="application/pdf,.pdf"
            aria-label="OPay statement PDF"
            disabled={busy}
            onChange={e => setFile(e.target.files?.[0] ?? null)}
          />
          <Button onClick={() => void upload()} disabled={!file || busy}>
            {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
            {busy ? 'Importing…' : 'Import'}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Nothing was imported</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              {result.added.toLocaleString()} new transactions added
            </CardTitle>
            <CardDescription>
              {formatDate(result.periodStart)} to {formatDate(result.periodEnd)}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <ul className="text-muted-foreground">
              <li>{result.alreadyImported.toLocaleString()} already imported, skipped</li>
              <li>{result.internalTransfers.toLocaleString()} new moves between Wallet and Savings, not counted as spending</li>
              <li>
                {result.loansAdded} loans added to <Link to="/finance/debts" className="underline">Debts</Link>,{' '}
                {result.loanRepayments} loan repayments applied
              </li>
              <li>{result.failedAttemptsSkipped.toLocaleString()} failed payment attempts in this file, left out</li>
            </ul>
            <ul>
              {result.wallets.map(w => (
                <li key={w.name} className="flex justify-between border-b py-1">
                  <span>{w.name}</span>
                  <span className="font-medium">{formatNaira(w.balance)}</span>
                </li>
              ))}
            </ul>
            {result.warnings.map(warning => (
              <Alert key={warning}>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{warning}</AlertDescription>
              </Alert>
            ))}
            <Button asChild variant="outline" className="self-start">
              <Link to="/finance/transactions">View transactions</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
