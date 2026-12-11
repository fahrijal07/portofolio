"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { useSpecular } from "@/hooks/useSpecular";
import { Tilt } from "./Tilt";
import { Sheet } from "./Sheet";
import { Icon } from "./icons";

export function LockedPhoto() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const spec = useSpecular();
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <Tilt max={7}>
        <motion.button
          ref={btnRef}
          type="button"
          className="locked-photo glass"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          {...spec}
        >
          <div className="locked-photo-media">
            {profile.photo ? (
              <Image src={profile.photo} alt="" fill sizes="(max-width: 860px) 90vw, 380px" className="locked-photo-img" />
            ) : (
              <div className="photo-placeholder" aria-hidden="true">
                MFR
              </div>
            )}
          </div>
          <div className="locked-photo-overlay">
            <motion.span
              className="locked-photo-icon"
              aria-hidden="true"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon name="lock" size={22} />
            </motion.span>
            <span className="locked-photo-label">Tap to view</span>
          </div>
        </motion.button>
      </Tilt>

      <Sheet open={open} onClose={close} labelledBy="photoModalTitle" returnFocusRef={btnRef}>
        <span className="modal-lock" aria-hidden="true">
          <Icon name="lock" size={24} />
        </span>
        <h3 id="photoModalTitle">Hire me to unlock this page</h3>
        <p>Hubungi saya untuk peluang kerja atau kolaborasi.</p>
        <div className="modal-actions">
          <button className="btn btn-ghost" type="button" onClick={close}>
            Tutup
          </button>
          <a className="btn btn-primary" href="#kontak" onClick={close}>
            Hubungi saya
          </a>
        </div>
      </Sheet>
    </>
  );
}
