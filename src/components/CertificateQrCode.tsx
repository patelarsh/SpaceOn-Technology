"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download } from "lucide-react";

interface CertificateQrCodeProps {
  certificateNumber: string;
  size?: number;
  darkSurface?: boolean;
  showActions?: boolean;
}

const VERIFY_CERT_ORIGIN =
  process.env.NEXT_PUBLIC_VERIFY_CERT_ORIGIN || "https://verify-certificate.spaceon.in";

export function buildVerifyPath(certificateNumber: string): string {
  return `/verify-certificate?cert=${encodeURIComponent(certificateNumber.trim().toUpperCase())}`;
}

export function buildPublicVerifyUrl(certificateNumber: string): string {
  const cleanOrigin = VERIFY_CERT_ORIGIN.replace(/\/$/, "");
  return `${cleanOrigin}/?cert=${encodeURIComponent(certificateNumber.trim().toUpperCase())}`;
}

export function buildReadableVerifyUrl(certificateNumber: string): string {
  const cleanOrigin = VERIFY_CERT_ORIGIN.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return `${cleanOrigin}/?cert=${certificateNumber.trim().toUpperCase()}`;
}

export function CertificateQrCode({
  certificateNumber,
  size = 176,
  darkSurface = false,
  showActions = true,
}: CertificateQrCodeProps) {
  const cleanCert = certificateNumber.trim().toUpperCase();
  const cleanOriginHost = VERIFY_CERT_ORIGIN.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const targetUrl = buildPublicVerifyUrl(certificateNumber);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;

    QRCode.toDataURL(targetUrl, {
      width: Math.max(size * 2, 320),
      margin: 2,
      errorCorrectionLevel: "M",
      color: {
        dark: "#050C09",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl("");
      });

    return () => {
      cancelled = true;
    };
  }, [targetUrl, size]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard access is blocked.
    }
  };

  const handleDownloadPng = async () => {
    try {
      const hiResUrl = await QRCode.toDataURL(targetUrl, {
        width: 720,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: "#050C09",
          light: "#FFFFFF",
        },
      });
      const link = document.createElement("a");
      link.href = hiResUrl;
      link.download = `${certificateNumber.trim().toUpperCase()}-qr.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Ignore download failure cleanly.
    }
  };

  const handleDownloadSvg = async () => {
    try {
      const svgMarkup = await QRCode.toString(targetUrl, {
        type: "svg",
        width: 360,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: "#050C09",
          light: "#FFFFFF",
        },
      });
      const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${certificateNumber.trim().toUpperCase()}-qr.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // Ignore download failure cleanly.
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="flex items-center justify-center rounded-xl border border-[#D3DDD8] bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.18)]"
        style={{ width: size + 28, height: size + 28 }}
      >
        {qrDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={qrDataUrl}
            alt={`QR code for certificate ${certificateNumber}`}
            width={size}
            height={size}
            className="block rounded-xs"
          />
        ) : (
          <div
            style={{ width: size, height: size }}
            className="flex items-center justify-center bg-[#F4F6F5] font-sans text-xs text-[#4A5852]"
          >
            Generating QR...
          </div>
        )}
      </div>

      {showActions && (
        <div className="flex w-full flex-col gap-2.5">
          <div
            className={`rounded-xl border px-3.5 py-2.5 font-sans text-xs leading-snug ${
              darkSurface
                ? "border-[#1F2E27] bg-[#0B1410] text-[#C5D0CB]"
                : "border-[#D3DDD8] bg-[#F4F6F5] text-[#283530]"
            }`}
            title={targetUrl}
          >
            <span className="block text-[11px] opacity-80">{cleanOriginHost}</span>
            <span
              className={`mt-0.5 block break-all font-medium tabular-nums ${
                darkSurface ? "text-[#10E8A3]" : "text-[#046A49]"
              }`}
            >
              /?cert={cleanCert}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
              darkSurface
                ? "bg-[#10E8A3] text-[#050C09] hover:bg-[#34F5B6]"
                : "bg-[#046A49] text-white hover:bg-[#058259]"
            }`}
          >
            {copied ? (
              <>
                <Check
                  className={`h-3.5 w-3.5 shrink-0 ${
                    darkSurface ? "text-[#050C09]" : "text-white"
                  }`}
                  aria-hidden="true"
                />
                <span className={darkSurface ? "text-[#050C09]" : "text-white"}>
                  Link Copied
                </span>
              </>
            ) : (
              <>
                <Copy
                  className={`h-3.5 w-3.5 shrink-0 ${
                    darkSurface ? "text-[#050C09]" : "text-white"
                  }`}
                  aria-hidden="true"
                />
                <span className={darkSurface ? "text-[#050C09]" : "text-white"}>
                  Copy Verification Link
                </span>
              </>
            )}
          </button>

          <div className="grid grid-cols-2 gap-2 print:hidden">
            <button
              type="button"
              onClick={handleDownloadPng}
              aria-label={`Download PNG QR for ${certificateNumber}`}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                darkSurface
                  ? "border-[#2B4036] bg-[#111916] text-[#F4F6F5] hover:border-[#10E8A3] hover:text-[#10E8A3]"
                  : "border-[#D3DDD8] bg-white text-[#111715] hover:border-[#046A49] hover:text-[#046A49]"
              }`}
            >
              <Download
                className={`h-3.5 w-3.5 shrink-0 ${
                  darkSurface ? "text-[#F4F6F5]" : "text-[#111715]"
                }`}
                aria-hidden="true"
              />
              <span className={darkSurface ? "text-[#F4F6F5]" : "text-[#111715]"}>
                PNG
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadSvg}
              aria-label={`Download SVG QR for ${certificateNumber}`}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                darkSurface
                  ? "border-[#2B4036] bg-[#111916] text-[#F4F6F5] hover:border-[#10E8A3] hover:text-[#10E8A3]"
                  : "border-[#D3DDD8] bg-white text-[#111715] hover:border-[#046A49] hover:text-[#046A49]"
              }`}
            >
              <Download
                className={`h-3.5 w-3.5 shrink-0 ${
                  darkSurface ? "text-[#F4F6F5]" : "text-[#111715]"
                }`}
                aria-hidden="true"
              />
              <span className={darkSurface ? "text-[#F4F6F5]" : "text-[#111715]"}>
                SVG
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
