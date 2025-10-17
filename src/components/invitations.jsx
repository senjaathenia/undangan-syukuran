"use client";

import { useMemo } from "react";
import Link from "next/link";
import TransitionWrapper from "./TransitionWrapper";
import { Button } from "./ui/button";
import { useSearchParams } from "next/navigation";

export default function Invitations({
  couple,
  dateTime,
  location,
  rsvp,
  schedule,
  gallery = [],
}) {
  const params = useSearchParams();
  const guest = params.get("to");

  // hitung countdown sekali per render dengan referensi pada waktu target
  const target = useMemo(
    () => new Date(dateTime?.iso || Date.now()),
    [dateTime?.iso]
  );

  return (
    <div className="bg-background text-foreground">
      {/* HERO — video background */}
      <section className="relative h-[80dvh] min-h-[520px] w-full overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/wedding-teaser.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Video teaser undangan"
        />
        <div className="absolute inset-0 bg-background/40" />
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <TransitionWrapper>
              <p className="mb-2 text-sm tracking-wide text-muted-foreground">
                Undangan Pernikahan
              </p>
              <h1 className="text-pretty text-4xl font-semibold md:text-6xl">
                {couple?.bride} <span className="text-primary">&</span>{" "}
                {couple?.groom}
              </h1>
              <p className="mt-4 text-balance text-sm md:text-base text-primary-foreground bg-primary/80 inline-block px-3 py-1 rounded-full">
                {dateTime?.display}
              </p>
              {guest && (
                <p className="mt-4 text-sm">
                  Kepada Yth. <span className="font-medium">{guest}</span>
                </p>
              )}
              <div className="mt-6 flex items-center justify-center gap-3">
                <Button asChild className="bg-primary text-primary-foreground">
                  <Link href="#details" aria-label="Lihat detail acara">
                    Lihat Detail
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link
                    href={rsvp?.whatsapp || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Konfirmasi kehadiran via WhatsApp"
                  >
                    Konfirmasi Kehadiran
                  </Link>
                </Button>
              </div>
            </TransitionWrapper>
          </div>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <TransitionWrapper>
          <h2 className="text-center text-2xl font-semibold">
            Menuju Hari Bahagia
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            Simpan tanggalnya dan datang memberi doa terbaik.
          </p>
          <div className="mt-6">
            <Countdown target={target} />
          </div>
        </TransitionWrapper>
      </section>

      {/* DETAILS */}
      <section id="details" className="mx-auto max-w-5xl px-6 py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <TransitionWrapper className="rounded-xl border bg-card p-6">
            <h3 className="text-lg font-semibold">Detail Acara</h3>
            <p className="mt-2 text-muted-foreground">{dateTime?.display}</p>
            <div className="mt-4 space-y-3">
              {schedule?.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="rounded-md bg-secondary px-2 py-1 text-sm text-secondary-foreground">
                    {item.time}
                  </div>
                  <div className="text-sm">{item.title}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Button asChild className="bg-primary text-primary-foreground">
                <Link
                  href={rsvp?.whatsapp || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Konfirmasi kehadiran"
                >
                  RSVP WhatsApp
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link
                  href={location?.mapsUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka Google Maps"
                >
                  Buka Maps
                </Link>
              </Button>
            </div>
          </TransitionWrapper>

          <TransitionWrapper className="rounded-xl border bg-card p-6">
            <h3 className="text-lg font-semibold">Lokasi</h3>
            <p className="mt-2">
              <span className="font-medium">{location?.name}</span>
              <br />
              <span className="text-muted-foreground">{location?.address}</span>
            </p>
            <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg border">
              <iframe
                title="Peta lokasi"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  location?.name || ""
                )}&output=embed`}
                className="h-full w-full"
                loading="lazy"
              />
            </div>
          </TransitionWrapper>
        </div>
      </section>

      {/* GALLERY */}
      {gallery?.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-10 md:py-16">
          <TransitionWrapper>
            <h3 className="text-center text-2xl font-semibold">Galeri</h3>
            <p className="mt-2 text-center text-muted-foreground">
              Sekilas momen kebersamaan kami.
            </p>
          </TransitionWrapper>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((src, idx) => (
              <TransitionWrapper
                key={idx}
                delay={idx * 80}
                className="overflow-hidden rounded-lg border"
              >
                {/* alt di-set deskriptif untuk aksesibilitas */}
                <img
                  src={src || "/placeholder.svg"}
                  alt={`Foto prewedding ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </TransitionWrapper>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="px-6 py-10">
        <TransitionWrapper className="mx-auto max-w-3xl rounded-xl border bg-card p-6 text-center">
          <p className="text-pretty">
            Merupakan suatu kehormatan dan kebahagiaan apabila{" "}
            {guest ? <strong>{guest}</strong> : "Bapak/Ibu/Saudara/i"} berkenan
            hadir untuk memberikan doa restu.
          </p>
          <p className="mt-3 text-muted-foreground">
            Terima kasih atas perhatian dan doa yang tulus.
          </p>
          <p className="mt-4 font-medium">
            {couple?.bride} & {couple?.groom}
          </p>
        </TransitionWrapper>
      </footer>
    </div>
  );
}

function Countdown({ target }) {
  // interval berjalan di komponen client
  const { d, h, m, s } = useCountdown(target);

  return (
    <div className="mx-auto grid max-w-3xl grid-cols-4 gap-3 text-center">
      <TimeBox label="Hari" value={d} />
      <TimeBox label="Jam" value={h} />
      <TimeBox label="Menit" value={m} />
      <TimeBox label="Detik" value={s} />
    </div>
  );
}

function TimeBox({ label, value }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="text-3xl font-semibold tabular-nums">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

import { useEffect, useState } from "react";
function useCountdown(targetDate) {
  const calc = () => {
    const now = new Date().getTime();
    const end = new Date(targetDate).getTime();
    const diff = Math.max(0, end - now);
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    return { d, h, m, s };
  };

  const [time, setTime] = useState(calc());

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return time;
}
