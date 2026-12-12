"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type LeadershipProfile = {
  readonly name: string;
  readonly role: string;
  readonly image: string;
  readonly slug: string;
};

type LeadershipProfileGridProps = {
  readonly profiles: readonly LeadershipProfile[];
};

export function LeadershipProfileGrid({ profiles }: LeadershipProfileGridProps) {
  const [activeProfile, setActiveProfile] = useState<LeadershipProfile | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (activeProfile && !dialog.open) {
      dialog.showModal();
    }

    if (!activeProfile && dialog.open) {
      dialog.close();
    }
  }, [activeProfile]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const handleClose = () => setActiveProfile(null);
    dialog.addEventListener("close", handleClose);

    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const openProfile = (profile: LeadershipProfile) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setActiveProfile(profile);
  };

  return (
    <>
      <section className="leadership-grid" aria-label="MHIS leadership team">
        {profiles.map((profile) => (
          <article key={profile.slug} className="leadership-card">
            <a
              className="leadership-card__photo"
              href="#leadership-profile-dialog"
              data-opens-in="popup"
              data-slug={profile.slug}
              aria-label={`Open biography for ${profile.name}`}
              onClick={openProfile(profile)}
            >
              <Image
                src={profile.image}
                alt={profile.name}
                width={720}
                height={540}
                sizes="(min-width: 1200px) 20vw, (min-width: 1000px) 25vw, (min-width: 800px) 33vw, (min-width: 600px) 50vw, 100vw"
              />
            </a>

            <h2 className="leadership-card__name">
              <a href="#leadership-profile-dialog" data-opens-in="popup" data-slug={profile.slug} onClick={openProfile(profile)}>
                {profile.name}
              </a>
            </h2>
            <p className="leadership-card__role">{profile.role}</p>
          </article>
        ))}
      </section>

      <dialog
        ref={dialogRef}
        id="leadership-profile-dialog"
        className="profile-dialog"
        aria-labelledby="profile-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setActiveProfile(null);
          }
        }}
      >
        <button className="profile-dialog__close" type="button" aria-label="Close biography" onClick={() => setActiveProfile(null)}>
          ×
        </button>
        {activeProfile ? (
          <div className="profile-dialog__content">
            <h2 id="profile-dialog-title">{activeProfile.name}</h2>
            <p>{activeProfile.role}</p>
            <p>Biography information will be provided by the school.</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
