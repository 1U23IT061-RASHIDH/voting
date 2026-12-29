import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Upload,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Loader2,
  GraduationCap,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function resizeImageToDataUrl(file, maxDim = 640) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.onerror = () => reject(new Error("Invalid image file."));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

const WIZARD_STEPS = [
  { id: 1, label: "Identity & Office" },
  { id: 2, label: "Portrait" },
  { id: 3, label: "Manifesto" },
  { id: 4, label: "Review" },
];

export default function NominationModal({
  isOpen,
  onClose,
  initialPosition,
  positions,
}) {
  const navigate = useNavigate();
  const { user, isAuthenticated, isStudent, submitNomination } = useAuth();

  const [step, setStep] = useState(1);
  const [position, setPosition] = useState(
    initialPosition || positions[0]?.title || "President"
  );
  const [experience, setExperience] = useState("");
  const [manifesto, setManifesto] = useState("");
  const [vision, setVision] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [processingPhoto, setProcessingPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedNom, setSubmittedNom] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setPosition(initialPosition || positions[0]?.title || "President");
      setError("");
      setSubmittedNom(null);
    }
  }, [isOpen, initialPosition, positions]);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }
    setProcessingPhoto(true);
    try {
      const dataUrl = await resizeImageToDataUrl(file, 640);
      setPhotoDataUrl(dataUrl);
      setPhotoName(file.name);
    } catch {
      setError("Unable to process the selected image. Please try another photo.");
    } finally {
      setProcessingPhoto(false);
    }
  };

  const handleNextStep = () => {
    setError("");
    if (step === 2 && !photoDataUrl) {
      setError("Please upload your profile portrait before continuing.");
      return;
    }
    if (step === 3 && (!manifesto.trim() || manifesto.trim().length < 10)) {
      setError("Please enter a leadership manifesto (at least 10 characters).");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = async () => {
    setError("");
    setSubmitting(true);

    const res = await submitNomination({
      position,
      experience,
      manifesto,
      vision,
      photoDataUrl,
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }

    setSubmittedNom(res.nomination);
    setExperience("");
    setManifesto("");
    setVision("");
    setPhotoDataUrl("");
    setPhotoName("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#080D19]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="nomination-modal-title"
            className="w-full max-w-2xl bg-gradient-to-br from-[#111C30] via-[#0B1324] to-[#080D19] border border-[#C8A96B]/40 rounded-lg p-7 sm:p-10 text-[#F4EFE5] shadow-[0_36px_95px_rgba(0,0,0,0.85)] relative my-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B] to-transparent"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close nomination form"
              className="absolute top-6 right-6 w-9 h-9 rounded-md border border-[#F4EFE5]/15 bg-[#080D19]/60 flex items-center justify-center text-[#A7AFBE] hover:text-[#C8A96B] hover:border-[#C8A96B]/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C8A96B] font-medium">
              Nomination Experience
            </span>
            <h2
              id="nomination-modal-title"
              className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#F4EFE5]"
            >
              Council Candidacy Application
            </h2>

            {!isAuthenticated || !isStudent ? (
              <div className="mt-6 border border-[#C8A96B]/30 bg-[#080D19]/65 rounded-md p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-[#C8A96B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-editorial text-xl text-[#F4EFE5]">
                      Student Sign-In Required
                    </h3>
                    <p className="mt-1 text-sm text-[#A7AFBE] leading-relaxed">
                      Sign in with your registered Student account to submit a nomination for{" "}
                      <span className="text-[#C8A96B]">{position}</span>.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/login?role=STUDENT");
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d6b97e]"
                  >
                    <span>Sign In as Student</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/register?role=STUDENT");
                    }}
                    className="px-6 py-3 rounded-md border border-[#F4EFE5]/20 text-xs uppercase tracking-[0.18em] text-[#F4EFE5]/85 hover:border-[#C8A96B]/60"
                  >
                    Create Student Account
                  </button>
                </div>
              </div>
            ) : submittedNom ? (
              <div className="mt-6 border border-[#C8A96B]/40 bg-[#080D19]/70 rounded-md p-7 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#C8A96B]/15 border border-[#C8A96B]/50 flex items-center justify-center text-[#C8A96B]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-editorial text-3xl text-[#F4EFE5]">
                  Application Received
                </h3>
                <p className="text-sm text-[#A7AFBE] max-w-md mx-auto leading-relaxed">
                  Your nomination for{" "}
                  <strong className="text-[#C8A96B]">{submittedNom.position}</strong> is now{" "}
                  <strong className="text-[#F4EFE5]">Pending</strong> Admin verification. Upon approval, your profile will be published to Candidates.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 px-7 py-3 rounded-md bg-[#C8A96B] text-[#080D19] text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  Return to Election
                </button>
              </div>
            ) : (
              <>
                {/* 4-Step Progress Indicator */}
                <div className="mt-6 mb-7 grid grid-cols-4 gap-2">
                  {WIZARD_STEPS.map((s) => {
                    const active = step === s.id;
                    const done = step > s.id;
                    return (
                      <div key={s.id} className="space-y-1.5">
                        <div
                          className={`h-1 rounded-full transition-colors ${
                            done || active ? "bg-[#C8A96B]" : "bg-[#F4EFE5]/15"
                          }`}
                        />
                        <p
                          className={`text-[10px] uppercase tracking-[0.16em] ${
                            active
                              ? "text-[#C8A96B] font-semibold"
                              : done
                              ? "text-[#F4EFE5]/80"
                              : "text-[#A7AFBE]/60"
                          }`}
                        >
                          0{s.id} · {s.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Step Content */}
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-md bg-[#080D19]/70 border border-[#F4EFE5]/10 text-xs">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7AFBE] block">
                            Full Name
                          </span>
                          <span className="text-[#F4EFE5] font-medium mt-0.5 block">
                            {user.fullName}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7AFBE] block">
                            Student ID
                          </span>
                          <span className="font-mono text-[#C8A96B] mt-0.5 block">
                            {user.id}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7AFBE] block">
                            Department &amp; Year
                          </span>
                          <span className="text-[#F4EFE5]/85 mt-0.5 block">
                            {user.department} · {user.year || "Student"}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7AFBE] block">
                            College Email
                          </span>
                          <span className="text-[#F4EFE5]/85 mt-0.5 block truncate">
                            {user.email}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.2em] text-[#F4EFE5]/85 mb-2">
                          Select Council Position
                        </label>
                        <select
                          value={position}
                          onChange={(e) => setPosition(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-md bg-[#080D19]/85 border border-[#F4EFE5]/20 focus:border-[#C8A96B] text-sm text-[#F4EFE5] focus:outline-none"
                        >
                          {positions.map((p) => (
                            <option key={p.title} value={p.title} className="bg-[#080D19]">
                              {p.roman} — {p.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#F4EFE5]/85">
                        Upload Official Portrait Photograph
                      </label>
                      <div className="flex flex-col sm:flex-row items-center gap-5">
                        <label className="flex-1 w-full cursor-pointer rounded-md border border-dashed border-[#C8A96B]/55 hover:border-[#C8A96B] bg-[#080D19]/55 px-6 py-8 flex flex-col items-center text-center gap-3 transition-colors">
                          {processingPhoto ? (
                            <Loader2 className="w-7 h-7 text-[#C8A96B] animate-spin" />
                          ) : (
                            <Upload className="w-7 h-7 text-[#C8A96B]" />
                          )}
                          <div>
                            <p className="text-xs font-medium text-[#F4EFE5]">
                              {photoName || "Click to upload portrait (JPG, PNG, WebP)"}
                            </p>
                            <p className="text-[11px] text-[#A7AFBE] mt-1">
                              Displayed on the Candidates page upon Admin approval
                            </p>
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>

                        {photoDataUrl && (
                          <img
                            src={photoDataUrl}
                            alt="Uploaded portrait preview"
                            className="w-32 h-40 rounded-md object-cover object-top border border-[#C8A96B]/60 shrink-0"
                          />
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.2em] text-[#F4EFE5]/85 mb-1.5">
                          Prior Leadership Experience (Optional)
                        </label>
                        <input
                          type="text"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          placeholder="e.g., Class Representative, Literary Club Secretary"
                          className="w-full px-4 py-3 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 focus:border-[#C8A96B] text-sm text-[#F4EFE5] placeholder-[#A7AFBE]/50 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.2em] text-[#F4EFE5]/85 mb-1.5">
                          Core Manifesto Statement (Required)
                        </label>
                        <textarea
                          rows={2}
                          value={manifesto}
                          onChange={(e) => setManifesto(e.target.value)}
                          placeholder="A concise, memorable pledge for your peers..."
                          className="w-full px-4 py-3 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 focus:border-[#C8A96B] text-sm text-[#F4EFE5] placeholder-[#A7AFBE]/50 focus:outline-none resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.2em] text-[#F4EFE5]/85 mb-1.5">
                          Vision &amp; Key Priorities (Optional)
                        </label>
                        <textarea
                          rows={2}
                          value={vision}
                          onChange={(e) => setVision(e.target.value)}
                          placeholder="Describe your concrete initiatives for the upcoming term..."
                          className="w-full px-4 py-3 rounded-md bg-[#080D19]/80 border border-[#F4EFE5]/20 focus:border-[#C8A96B] text-sm text-[#F4EFE5] placeholder-[#A7AFBE]/50 focus:outline-none resize-none"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      <div className="p-5 rounded-md bg-[#080D19]/75 border border-[#C8A96B]/35 flex flex-col sm:flex-row gap-5 items-start">
                        {photoDataUrl && (
                          <img
                            src={photoDataUrl}
                            alt={user.fullName}
                            className="w-24 h-28 rounded-md object-cover object-top border border-[#C8A96B]/50 shrink-0"
                          />
                        )}
                        <div className="space-y-1.5 text-xs">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A96B] font-semibold">
                            {position}
                          </span>
                          <h3 className="font-editorial text-2xl text-[#F4EFE5]">
                            {user.fullName}
                          </h3>
                          <p className="text-[#A7AFBE] font-mono">
                            {user.id} · {user.department}
                          </p>
                          {experience && (
                            <p className="text-[#F4EFE5]/80 pt-1">
                              <strong className="text-[#C8A96B]">Experience:</strong> {experience}
                            </p>
                          )}
                          <p className="font-editorial italic text-base text-[#F4EFE5] pt-1">
                            &ldquo;{manifesto}&rdquo;
                          </p>
                          {vision && (
                            <p className="text-[#A7AFBE] leading-relaxed">{vision}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && (
                  <div className="mt-4 p-3.5 rounded-md bg-red-950/55 border border-red-400/35 flex items-start gap-2.5 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="mt-7 pt-5 border-t border-[#F4EFE5]/10 flex items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setStep((s) => s - 1);
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-md border border-[#F4EFE5]/20 text-xs uppercase tracking-[0.16em] text-[#A7AFBE] hover:text-[#F4EFE5]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-3 rounded-md border border-[#F4EFE5]/20 text-xs uppercase tracking-[0.16em] text-[#A7AFBE] hover:text-[#F4EFE5]"
                    >
                      Cancel
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      disabled={processingPhoto}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#C8A96B] hover:bg-[#d6b97e] text-[#080D19] text-xs font-semibold uppercase tracking-[0.18em]"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#C8A96B] hover:bg-[#d6b97e] text-[#080D19] text-xs font-semibold uppercase tracking-[0.18em] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Nomination</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
