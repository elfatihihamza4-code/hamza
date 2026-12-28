"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import type { LearnerProgress } from "@/lib/progress";

export default function AccountSync({
  progress,
  onLoad
}: {
  progress: LearnerProgress;
  onLoad: (progress: LearnerProgress) => void;
}) {
  const [client, setClient] = useState<ReturnType<typeof getSupabaseBrowserClient>>(null);
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [hasCloudState, setHasCloudState] = useState(false);

  useEffect(() => {
    const activeClient = getSupabaseBrowserClient();
    setClient(activeClient);
    if (!activeClient) return;
    activeClient.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id || "");
      setAddress(data.user?.email || "");
    });
    const { data } = activeClient.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id || "");
      setAddress(session?.user.email || "");
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function submitAuth() {
    if (!client) return;
    setBusy(true);
    setMessage("");
    try {
      const result = mode === "signup"
        ? await client.auth.signUp({ email: email.trim(), password })
        : await client.auth.signInWithPassword({ email: email.trim(), password });
      if (result.error) throw result.error;
      if (mode === "signup") {
        if (result.data.session && result.data.user) {
          setUserId(result.data.user.id);
          setAddress(result.data.user.email || email);
          setMessage("Account created and signed in. You can now save or load your learning progress.");
        } else {
          setUserId("");
          setAddress(email.trim());
          setMessage("Account created. Check your email to confirm the address, then return here and sign in.");
        }
      } else if (result.data.user) {
        setUserId(result.data.user.id);
        setAddress(result.data.user.email || email);
        setMessage("Signed in. You can now load or save your learning progress.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  }

  async function saveCloud() {
    if (!client || !userId) return;
    setBusy(true);
    setMessage("");
    try {
      const { error } = await client.from("learner_state").upsert({
        user_id: userId,
        state: progress,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (error) throw error;
      setHasCloudState(true);
      setMessage("Progress saved securely to your Supabase account.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Cloud save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function loadCloud() {
    if (!client || !userId) return;
    setBusy(true);
    setMessage("");
    try {
      const { data, error } = await client.from("learner_state")
        .select("state")
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      if (!data?.state || typeof data.state !== "object") {
        setHasCloudState(false);
        setMessage("There is no cloud backup for this account yet. Save this browser's progress first.");
      } else {
        onLoad(data.state as LearnerProgress);
        setHasCloudState(true);
        setMessage("Cloud progress loaded into this browser.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Cloud load failed.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    if (!client) return;
    setBusy(true);
    const { error } = await client.auth.signOut();
    setBusy(false);
    setMessage(error ? error.message : "Signed out. Your local browser progress remains available.");
  }

  if (!client) {
    return <div className="rounded-3xl border border-slate-100 bg-white p-5">
      <div className="flex items-center gap-2"><span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-extrabold uppercase text-amber-700">Not connected</span><span className="text-xs text-slate-500">Supabase account</span></div>
      <h3 className="mt-3 font-black">Cloud backup will appear here.</h3>
      <p className="mt-2 text-xs leading-5 text-slate-500">The app code is ready for Supabase Auth and the learner_state table. It needs a Supabase project URL, publishable key and the included SQL schema before sign-in can be enabled.</p>
    </div>;
  }

  return <div className="rounded-3xl border border-slate-100 bg-white p-5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div><h3 className="font-black">Account & cloud backup</h3><p className="mt-1 text-xs text-slate-500">Sign in to keep progress across browsers and devices.</p></div>
      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold uppercase text-emerald-700">{userId ? "Signed in" : "Not signed in"}</span>
    </div>
    {userId ? <>
      <p className="mt-4 text-xs text-slate-500">Signed in as <b className="text-slate-800">{address}</b></p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <button disabled={busy} onClick={saveCloud} className="rounded-xl bg-violet-600 py-3 text-xs font-black text-white disabled:opacity-40">{busy ? "Working…" : "Save this browser to cloud"}</button>
        <button disabled={busy} onClick={loadCloud} className="rounded-xl border border-slate-200 py-3 text-xs font-black disabled:opacity-40">Load cloud backup</button>
      </div>
      <button disabled={busy} onClick={signOut} className="mt-3 text-xs font-bold text-slate-500 underline underline-offset-4">Sign out</button>
      <p className="mt-2 text-[10px] text-slate-400">{hasCloudState ? "A cloud backup exists for this account." : "Save the current browser to create your first cloud backup."}</p>
    </> : <>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setMode("signin")} className={"rounded-lg px-3 py-2 text-[11px] font-bold " + (mode === "signin" ? "bg-violet-50 text-violet-700" : "bg-slate-50 text-slate-500")}>Sign in</button>
        <button onClick={() => setMode("signup")} className={"rounded-lg px-3 py-2 text-[11px] font-bold " + (mode === "signup" ? "bg-violet-50 text-violet-700" : "bg-slate-50 text-slate-500")}>Create account</button>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="rounded-xl border border-slate-200 px-3 py-3 text-xs outline-none focus:border-violet-400"/>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (8+ characters recommended)" className="rounded-xl border border-slate-200 px-3 py-3 text-xs outline-none focus:border-violet-400"/>
      </div>
      <button disabled={busy || !email.trim() || password.length < 6} onClick={submitAuth} className="mt-3 w-full rounded-xl bg-violet-600 py-3 text-xs font-black text-white disabled:opacity-40">{busy ? "Working…" : mode === "signup" ? "Create account" : "Sign in"}</button>
    </>}
    {message && <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">{message}</p>}
    <p className="mt-3 text-[10px] leading-5 text-slate-400">Only your own learner_state row is accessible through row-level security. A save or load happens only when you press its button; local learning continues to work without cloud sync.</p>
  </div>;
}
