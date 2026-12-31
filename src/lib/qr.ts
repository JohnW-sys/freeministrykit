export type QrKind = 'url' | 'wifi' | 'contact'

export function buildQrPayload(input: {
  kind: QrKind
  url: string
  ssid: string
  password: string
  encryption: 'WPA' | 'WEP' | 'nopass'
  contactName: string
  contactPhone: string
  contactEmail: string
}): string {
  if (input.kind === 'wifi') {
    const type = input.encryption === 'nopass' ? 'nopass' : input.encryption
    const password = input.encryption === 'nopass' ? '' : input.password
    return `WIFI:T:${type};S:${escapeWifi(input.ssid)};P:${escapeWifi(password)};;`
  }
  if (input.kind === 'contact') {
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${input.contactName}`,
      input.contactPhone ? `TEL:${input.contactPhone}` : '',
      input.contactEmail ? `EMAIL:${input.contactEmail}` : '',
      'END:VCARD',
    ]
      .filter(Boolean)
      .join('\n')
  }
  return input.url.trim()
}

function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1')
}
