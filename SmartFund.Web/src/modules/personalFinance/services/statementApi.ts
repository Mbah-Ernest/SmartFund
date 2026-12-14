import { api } from '../../../api/axios';
import { toApiClientError } from '../../../api/apiError';

export type OpayImportResultDto = {
  added: number;
  alreadyImported: number;
  failedAttemptsSkipped: number;
  internalTransfers: number;
  loansAdded: number;
  loanRepayments: number;
  periodStart: string;
  periodEnd: string;
  wallets: { name: string; balance: number; statementClosingBalance: number | null }[];
  warnings: string[];
};

export async function importOpayStatement(file: File): Promise<OpayImportResultDto> {
  const form = new FormData();
  form.append('file', file);

  try {
    const { data } = await api.post<OpayImportResultDto>('/statements/opay', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  } catch (error) {
    throw toApiClientError(error);
  }
}
