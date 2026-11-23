import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import logo from '../assets/logo-clear.png'

const SITE_URL = 'https://life4cut-two.vercel.app/'

export default function IntroScreen({ onNext }) {
  const [qrDataUrl, setQrDataUrl] = useState(null)
  const [showQr, setShowQr] = useState(false)

  useEffect(() => {
    QRCode.toDataURL(SITE_URL, {
      width: 220,
      margin: 1,
      color: { dark: '#2b2230', light: '#ffffff' },
    }).then(setQrDataUrl)
  }, [])

  return (
    <div className="screen intro-screen">
      <div className="camera-anim-stage">
        <div className="shutter-flash" />
        <svg
          className="camera-body-icon"
          viewBox="0 0 120 90"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M40 22 L46 11 H74 L80 22" />
          <rect x="6" y="22" width="108" height="62" rx="6" />
          <circle cx="60" cy="53" r="20" />
          <circle cx="60" cy="53" r="11" />
          <rect x="92" y="31" width="11" height="6" rx="1" />
        </svg>
        <div className="polaroid">
          <div className="polaroid-photo">
            <svg
              className="polaroid-photo-figure"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="38" cy="44" r="10" />
              <circle cx="63" cy="46" r="10" />
              <path d="M20 82 Q38 56 56 82" />
              <path d="M45 84 Q63 58 81 84" />
            </svg>
          </div>
        </div>
      </div>

      <div className="intro-fade-in">
        <div className="intro-body">
          <img src={logo} alt="교실 네컷" className="intro-logo" />
          <p className="hint-text">우리 반 친구들과 함께 찍는 즉석 포토부스</p>
        </div>
        <button className="btn btn-primary btn-large" onClick={onNext}>
          다음
        </button>
        <button className="btn btn-ghost qr-toggle-btn" onClick={() => setShowQr(true)}>
          QR코드로 열기
        </button>
      </div>

      {showQr && (
        <div className="qr-overlay" onClick={() => setShowQr(false)}>
          <div className="qr-panel" onClick={(e) => e.stopPropagation()}>
            <h2>QR코드를 스캔하세요</h2>
            {qrDataUrl && <img src={qrDataUrl} alt="접속 QR코드" className="qr-image" />}
            <p className="hint-text qr-url">{SITE_URL}</p>
            <button className="btn btn-primary" onClick={() => setShowQr(false)}>
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
