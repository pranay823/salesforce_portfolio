import { createDataSDK } from '@salesforce/platform-sdk';

export async function sendEnquiry(fields: FormData) {
  const sdk = await createDataSDK();
  const response = await sdk.fetch?.('/services/apexrest/portfolio/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(Object.fromEntries(fields)),
  });
  if (response?.status === 409) return 'duplicate';
  if (!response?.ok || (await response.json())?.saved !== true) return 'error';
  return 'sent';
}
