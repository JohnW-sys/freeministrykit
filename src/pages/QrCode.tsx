import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { toolBySlug } from '../data/tools'
import { ToolChrome } from '../components/ToolChrome'
import { downloadText } from '../lib/download'
import { downloadBlob } from '../lib/images'
import { buildQrPayload, type QrKind } from '../lib/qr'
import { usePersistentState } from '../lib/storage'

interface QrState {
  kind: QrKind
  url: string
  ssid: string
  password: string
  encryption: 'WPA' | 'WEP' | 'nopass'
  contactName: string
  contactPhone: string
  contactEmail: string
  label: string
}

const INITIAL: QrState = {
  kind: 'url',
  url: 'https://example.church/give',
  ssid: 'GraceGuest',
  password: '',
  encryption: 'WPA',
  contactName: 'Grace Community Church',
  contactPhone: '',
  contactEmail: '',
  label: 'Scan to give',
}

export function QrCode() {
  const tool = toolBySlug('qr-code')!
  const [state, setState] = usePersistentState('freeministrykit:qr-code', INITIAL)
  const [png, setPng] = useState('')
  const [svg, setSvg] = useState('')
  const payload = buildQrPayload(state)

  useEffect(() => {
    if (!payload) {
      setPng('')
      setSvg('')
      return
    }
    void QRCode.toDataURL(payload, { width: 720, margin: 1, errorCorrectionLevel: 'M' }).then(setPng)
    void QRCode.toString(payload, { type: 'svg', margin: 1 }).then(setSvg)
  }, [payload])

  async function downloadPng() {
    const canvas = document.createElement('canvas')
    canvas.width = 720
    canvas.height = state.label ? 820 : 720
    const context = canvas.getContext('2d')
    if (!context || !png) return
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    const image = new Image()
    image.src = png
    await image.decode()
    context.drawImage(image, 0, 0, 720, 720)
    if (state.label) {
      context.fillStyle = '#1a1f2b'
      context.font = '32px "Source Sans 3", sans-serif'
      context.textAlign = 'center'
      context.fillText(state.label, 360, 780)
    }
    canvas.toBlob((blob) => {
      if (blob) downloadBlob('freeministrykit-qr.png', blob)
    })
  }

  return (
    <ToolChrome tool={tool}>
      <div className="tool-layout">
        <section className="card stack">
          <div className="chip-row">
            {(['url', 'wifi', 'contact'] as QrKind[]).map((kind) => (
              <button
                key={kind}
                type="button"
                className={state.kind === kind ? 'chip active' : 'chip'}
                onClick={() => setState({ ...state, kind })}
              >
                {kind === 'url' ? 'Link' : kind === 'wifi' ? 'Wi-Fi' : 'Contact'}
              </button>
            ))}
          </div>
          {state.kind === 'url' ? (
            <label>
              URL
              <input value={state.url} onChange={(event) => setState({ ...state, url: event.target.value })} />
            </label>
          ) : null}
          {state.kind === 'wifi' ? (
            <>
              <label>
                Network name
                <input value={state.ssid} onChange={(event) => setState({ ...state, ssid: event.target.value })} />
              </label>
              <label>
                Password
                <input
                  value={state.password}
                  onChange={(event) => setState({ ...state, password: event.target.value })}
                />
              </label>
              <label>
                Encryption
                <select
                  value={state.encryption}
                  onChange={(event) =>
                    setState({ ...state, encryption: event.target.value as QrState['encryption'] })
                  }
                >
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">No password</option>
                </select>
              </label>
            </>
          ) : null}
          {state.kind === 'contact' ? (
            <>
              <label>
                Name
                <input
                  value={state.contactName}
                  onChange={(event) => setState({ ...state, contactName: event.target.value })}
                />
              </label>
              <label>
                Phone
                <input
                  value={state.contactPhone}
                  onChange={(event) => setState({ ...state, contactPhone: event.target.value })}
                />
              </label>
              <label>
                Email
                <input
                  value={state.contactEmail}
                  onChange={(event) => setState({ ...state, contactEmail: event.target.value })}
                />
              </label>
            </>
          ) : null}
          <label>
            Optional label
            <input value={state.label} onChange={(event) => setState({ ...state, label: event.target.value })} />
          </label>
        </section>
        <section className="card stack preview-card">
          {png ? <img src={png} alt="QR code preview" className="qr-preview" /> : null}
          {state.label ? <p>{state.label}</p> : null}
          <div className="inline-actions">
            <button type="button" className="btn primary" onClick={() => void downloadPng()}>
              Download PNG
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => downloadText('freeministrykit-qr.svg', svg, 'image/svg+xml')}
            >
              Download SVG
            </button>
          </div>
        </section>
      </div>
    </ToolChrome>
  )
}
