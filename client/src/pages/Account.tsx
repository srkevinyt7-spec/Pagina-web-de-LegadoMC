import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { API_ENABLED, STATIC_MODE } from "@/lib/staticMode";
import { loginLocalAccount, registerLocalAccount, useLocalUser } from "@/lib/localAuth";
import { Eye, EyeOff, KeyRound, Loader2, ShieldCheck, UserPlus } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation } from "wouter";

type Mode = "login" | "register";

function LocalAccountForm() {
  const [, navigate] = useLocation();
  const sessionUser = useLocalUser();
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (sessionUser) navigate("/mi-cuenta"); }, [sessionUser, navigate]);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setBusy(true);
    try {
      if (mode === "register") await registerLocalAccount({ username, email, password });
      else await loginLocalAccount({ identifier, password });
      navigate("/mi-cuenta");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo completar el acceso.");
    } finally { setBusy(false); }
  };
  return <main className="min-h-screen bg-[#10180e] px-4 py-8 text-white sm:grid sm:place-items-center"><div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#172315] shadow-2xl lg:grid-cols-[.92fr_1.08fr]"><aside className="relative overflow-hidden bg-[linear-gradient(145deg,#f5a524,#c9671e)] p-8 text-[#19200e] sm:p-12"><div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#ffe6a8]/45 blur-2xl" /><div className="relative flex h-full flex-col"><Link href="/" className="font-display text-3xl">Legado<span className="text-[#f7f0c9]">MC</span></Link><div className="my-auto py-16"><p className="text-xs font-extrabold uppercase tracking-[.18em]">Acceso de comunidad</p><h1 className="mt-4 font-display text-5xl leading-[.95]">Tu cuenta para el reino.</h1><p className="mt-6 max-w-sm leading-7 text-[#253015]/80">Crea tu perfil, comenta las novedades y mantente conectado con LegadoMC. Todas las cuentas empiezan como <strong>Miembro</strong>.</p></div><p className="text-sm font-semibold text-[#253015]/70">Crece a tu ritmo. Tu rango se gana con confianza.</p></div></aside><section className="p-7 sm:p-12"><div className="flex rounded-2xl bg-black/15 p-1"><button onClick={() => { setMode("login"); setMessage(null); }} className={`flex-1 rounded-xl px-4 py-3 text-sm font-extrabold transition ${mode === "login" ? "bg-white text-[#172315] shadow" : "text-white/60"}`}>Iniciar sesión</button><button onClick={() => { setMode("register"); setMessage(null); }} className={`flex-1 rounded-xl px-4 py-3 text-sm font-extrabold transition ${mode === "register" ? "bg-white text-[#172315] shadow" : "text-white/60"}`}>Crear cuenta</button></div><form onSubmit={submit} className="mt-9 space-y-5"><div><p className="font-display text-3xl">{mode === "login" ? "Qué bueno verte." : "Únete a LegadoMC."}</p><p className="mt-2 text-sm text-white/55">{mode === "login" ? "Usa tu correo o usuario y contraseña." : "Completa estos datos para crear tu cuenta de Miembro."}</p></div>{mode === "register" && <div className="space-y-2"><Label htmlFor="username">Nombre de usuario</Label><Input id="username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Ejemplo_Jugador" minLength={3} maxLength={32} required className="h-12 border-white/15 bg-white/5 text-white" /></div>}<div className="space-y-2"><Label htmlFor="identity">{mode === "login" ? "Correo o usuario" : "Correo electrónico"}</Label><Input id="identity" value={mode === "login" ? identifier : email} onChange={(event) => mode === "login" ? setIdentifier(event.target.value) : setEmail(event.target.value)} type={mode === "login" ? "text" : "email"} placeholder={mode === "login" ? "tu_correo o tu_usuario" : "tu@correo.com"} required className="h-12 border-white/15 bg-white/5 text-white" /></div><div className="space-y-2"><Label htmlFor="password">Contraseña</Label><div className="relative"><Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 8 caracteres" minLength={8} required className="h-12 border-white/15 bg-white/5 pr-12 text-white" /><button type="button" aria-label="Mostrar u ocultar contraseña" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-white/50 hover:text-white">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div></div>{message && <p className="rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{message}</p>}<Button type="submit" disabled={busy} className="h-12 w-full bg-[#70b653] font-extrabold text-[#10200e] hover:bg-[#8ccc67]">{busy ? <Loader2 className="h-5 w-5 animate-spin" /> : mode === "login" ? <KeyRound className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}{mode === "login" ? "Entrar a mi cuenta" : "Crear mi cuenta"}</Button></form><div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[.035] p-4 text-sm leading-6 text-white/55"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#ffd36b]" />En esta versión de GitHub Pages tu cuenta se guarda solo en este navegador (sin base de datos): sirve para tu perfil, Me gusta y comentarios aquí. Tu contraseña se guarda protegida con hash.</div></section></div></main>;
}

export default function Account() {
  const [, navigate] = useLocation();
  const utils = trpc.useUtils();
  const activeAccount = trpc.auth.me.useQuery(undefined, { enabled: API_ENABLED });
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const complete = async (account: { role: string }) => { await utils.auth.me.invalidate(); navigate(["moderador", "administrador", "fundador"].includes(account.role) ? "/admin" : "/mi-cuenta"); };
  const register = trpc.auth.register.useMutation({ onSuccess: complete, onError: (error) => setMessage(error.message) });
  const login = trpc.auth.login.useMutation({ onSuccess: complete, onError: (error) => setMessage(error.message) });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setMessage(null);
    if (mode === "register") {
      if (password.length < 8) return setMessage("La contraseña debe tener al menos 8 caracteres.");
      register.mutate({ username, email, password });
    } else {
      login.mutate({ identifier, password });
    }
  };
  const loading = register.isPending || login.isPending;

  useEffect(() => {
    if (activeAccount.data) navigate("/mi-cuenta");
  }, [activeAccount.data, navigate]);

  if (STATIC_MODE) return <LocalAccountForm />;
  if (activeAccount.isLoading || activeAccount.data) return <div className="grid min-h-screen place-items-center bg-[#10180e]"><Loader2 className="h-7 w-7 animate-spin text-[#ffd36b]" /></div>;

  return <main className="min-h-screen bg-[#10180e] px-4 py-8 text-white sm:grid sm:place-items-center"><div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#172315] shadow-2xl lg:grid-cols-[.92fr_1.08fr]"><aside className="relative overflow-hidden bg-[linear-gradient(145deg,#f5a524,#c9671e)] p-8 text-[#19200e] sm:p-12"><div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#ffe6a8]/45 blur-2xl" /><div className="relative flex h-full flex-col"><Link href="/" className="font-display text-3xl">Legado<span className="text-[#f7f0c9]">MC</span></Link><div className="my-auto py-16"><p className="text-xs font-extrabold uppercase tracking-[.18em]">Acceso de comunidad</p><h1 className="mt-4 font-display text-5xl leading-[.95]">Tu cuenta para el reino.</h1><p className="mt-6 max-w-sm leading-7 text-[#253015]/80">Crea tu perfil, entra al panel y mantente conectado con LegadoMC. Todas las cuentas empiezan como <strong>Miembro</strong>.</p></div><p className="text-sm font-semibold text-[#253015]/70">Crece a tu ritmo. Tu rango se gana con confianza.</p></div></aside><section className="p-7 sm:p-12"><div className="flex rounded-2xl bg-black/15 p-1"><button onClick={() => { setMode("login"); setMessage(null); }} className={`flex-1 rounded-xl px-4 py-3 text-sm font-extrabold transition ${mode === "login" ? "bg-white text-[#172315] shadow" : "text-white/60"}`}>Iniciar sesión</button><button onClick={() => { setMode("register"); setMessage(null); }} className={`flex-1 rounded-xl px-4 py-3 text-sm font-extrabold transition ${mode === "register" ? "bg-white text-[#172315] shadow" : "text-white/60"}`}>Crear cuenta</button></div><form onSubmit={submit} className="mt-9 space-y-5"><div><p className="font-display text-3xl">{mode === "login" ? "Qué bueno verte." : "Únete a LegadoMC."}</p><p className="mt-2 text-sm text-white/55">{mode === "login" ? "Usa tu correo o usuario y contraseña." : "Completa estos datos para crear tu cuenta de Miembro."}</p></div>{mode === "register" && <div className="space-y-2"><Label htmlFor="username">Nombre de usuario</Label><Input id="username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Ejemplo_Jugador" minLength={3} maxLength={32} required className="h-12 border-white/15 bg-white/5 text-white" /></div>}<div className="space-y-2"><Label htmlFor="identity">{mode === "login" ? "Correo o usuario" : "Correo electrónico"}</Label><Input id="identity" value={mode === "login" ? identifier : email} onChange={(event) => mode === "login" ? setIdentifier(event.target.value) : setEmail(event.target.value)} type={mode === "login" ? "text" : "email"} placeholder={mode === "login" ? "tu_correo o tu_usuario" : "tu@correo.com"} required className="h-12 border-white/15 bg-white/5 text-white" /></div><div className="space-y-2"><Label htmlFor="password">Contraseña</Label><div className="relative"><Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 8 caracteres" minLength={8} required className="h-12 border-white/15 bg-white/5 pr-12 text-white" /><button type="button" aria-label="Mostrar u ocultar contraseña" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-white/50 hover:text-white">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div></div>{message && <p className="rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{message}</p>}<Button type="submit" disabled={loading} className="h-12 w-full bg-[#70b653] font-extrabold text-[#10200e] hover:bg-[#8ccc67]">{loading ? <Loader2 className="h-5 w-5 animate-spin" /> : mode === "login" ? <KeyRound className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}{mode === "login" ? "Entrar a mi cuenta" : "Crear mi cuenta"}</Button></form><div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[.035] p-4 text-sm leading-6 text-white/55"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#ffd36b]" />Tu contraseña se guarda protegida. Los rangos superiores son asignados por el equipo autorizado.</div></section></div></main>;
}
