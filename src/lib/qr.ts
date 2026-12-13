import QRCode from 'qrcode';

export async function generateQrSvgDataUrl(payload: string): Promise<string> {
  const svg = await QRCode.toString(payload, {
    type: 'svg',
    margin: 2,
    width: 220,
    color: {
      dark: '#25211F',
      light: '#F1DFC0',
    },
  });
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
