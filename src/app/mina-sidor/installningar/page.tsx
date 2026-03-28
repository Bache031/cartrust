"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase/client";

export default function InstallningarPage() {
  const { profile, loading: authLoading, signOut } = useAuth();
  const [saved, setSaved] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Init form values from profile
  if (profile && !initialized) {
    setName(profile.name || "");
    setPhone(profile.phone || "");
    setInitialized(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError("");
    setSaved(false);

    if (newPassword && newPassword !== confirmPassword) {
      setPasswordError("Lösenorden matchar inte");
      return;
    }
    if (newPassword && newPassword.length < 8) {
      setPasswordError("Lösenordet måste vara minst 8 tecken");
      return;
    }

    const supabase = createClient();

    // Update profile
    await supabase.from("profiles").update({
      name,
      phone,
      email_notifications: emailNotifications,
      sms_notifications: smsNotifications,
    }).eq("id", profile!.id);

    // Update password if changed
    if (newPassword) {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setPasswordError(error.message);
        return;
      }
    }

    setSaved(true);
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setSaved(false), 3000);
  }

  async function handleDelete() {
    await signOut();
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <header className="bg-white border-b border-gray-100">
          <div className="mx-auto max-w-6xl px-5 h-14 flex items-center">
            <a href="/" className="flex items-center">
              <MekkaWordmark className="text-[15px] text-foreground" />
            </a>
          </div>
        </header>
        <div className="flex-1 flex items-center justify-center px-5">
          <div className="text-center">
            <p className="text-sm text-muted mb-3">Du måste logga in.</p>
            <a href="/logga-in" className="text-sm text-primary hover:underline">Logga in</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-2xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/mina-sidor" className="text-xs text-muted hover:text-foreground transition-colors">Tillbaka</a>
        </div>
      </header>

      <div className="mx-auto max-w-md px-5 py-8">
        <h1 className="text-xl font-bold mb-6">Inställningar</h1>

        {saved && (
          <div className="mb-4 px-3 py-2 rounded-md bg-accent/10 border border-accent/20 text-sm text-accent font-medium">
            Ändringar sparade
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          {/* Profile */}
          <div className="bg-white rounded-lg border border-gray-200 p-5 space-y-3">
            <h2 className="text-sm font-bold">Profil</h2>
            <div>
              <label className="text-xs font-medium text-muted uppercase tracking-wide">Namn</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted uppercase tracking-wide">E-post</label>
              <input type="email" value={profile.email} disabled
                className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm bg-gray-50 text-muted" />
              <p className="text-[10px] text-muted mt-1">E-post kan inte ändras.</p>
            </div>
            <div>
              <label className="text-xs font-medium text-muted uppercase tracking-wide">Telefon</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
            </div>
          </div>

          {/* Password */}
          <div className="bg-white rounded-lg border border-gray-200 p-5 space-y-3">
            <h2 className="text-sm font-bold">Byt lösenord</h2>
            <div>
              <label className="text-xs font-medium text-muted uppercase tracking-wide">Nytt lösenord</label>
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Minst 8 tecken"
                className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted uppercase tracking-wide">Bekräfta nytt lösenord</label>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
            </div>
            {passwordError && <p className="text-xs text-red-500">{passwordError}</p>}
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-lg border border-gray-200 p-5 space-y-3">
            <h2 className="text-sm font-bold">Notifikationer</h2>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">E-postnotiser</span>
              <div className={`w-10 h-6 rounded-full transition-colors ${emailNotifications ? "bg-accent" : "bg-gray-300"}`}
                onClick={() => setEmailNotifications(!emailNotifications)}>
                <div className={`w-4 h-4 rounded-full bg-white mt-1 transition-transform ${emailNotifications ? "translate-x-5" : "translate-x-1"}`} />
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">SMS-notiser</span>
              <div className={`w-10 h-6 rounded-full transition-colors ${smsNotifications ? "bg-accent" : "bg-gray-300"}`}
                onClick={() => setSmsNotifications(!smsNotifications)}>
                <div className={`w-4 h-4 rounded-full bg-white mt-1 transition-transform ${smsNotifications ? "translate-x-5" : "translate-x-1"}`} />
              </div>
            </label>
          </div>

          <button type="submit" className="w-full h-10 bg-accent hover:bg-accent-light text-white font-semibold text-sm rounded-md transition-colors cursor-pointer">
            Spara ändringar
          </button>
        </form>

        {/* Danger zone */}
        <div className="mt-8 bg-white rounded-lg border border-red-200 p-5">
          <h2 className="text-sm font-bold text-red-700 mb-2">Radera konto</h2>
          <p className="text-xs text-muted mb-3">Detta raderar ditt konto och all data permanent.</p>
          {showDeleteConfirm ? (
            <div className="flex gap-2">
              <button onClick={handleDelete} className="flex-1 h-9 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-md cursor-pointer">
                Ja, radera mitt konto
              </button>
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 h-9 border border-gray-200 text-xs font-medium rounded-md cursor-pointer">
                Avbryt
              </button>
            </div>
          ) : (
            <button onClick={() => setShowDeleteConfirm(true)} className="h-9 px-4 border border-red-300 text-red-700 text-xs font-medium rounded-md hover:bg-red-50 cursor-pointer">
              Radera konto
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
