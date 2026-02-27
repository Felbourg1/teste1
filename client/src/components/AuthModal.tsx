import { useState } from "react";
import { useLocation } from "wouter";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { Eye, EyeOff } from "lucide-react";

const imgSimboloLaranja =
  "https://www.figma.com/api/mcp/asset/753b67d0-6a55-483a-b3ad-c655a3c0d2f3";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  initialView?: "login" | "register";
}

function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const actualType = type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div className="relative w-full">
      <input
        id={id}
        type={actualType}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        data-testid={`input-${id}`}
        className="peer w-full border-2 border-[#6750a4] rounded-[4px] px-4 pt-5 pb-2 text-[#1d1b20] text-base outline-none focus:border-[#6750a4] bg-white placeholder-transparent"
        placeholder={label}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-1 text-[11px] text-[#6750a4] font-medium pointer-events-none transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-[#49454f] peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-[#6750a4]"
      >
        {label}
      </label>
      {type === "password" && (
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#49454f] hover:text-[#6750a4]"
          onClick={() => setShowPassword((v) => !v)}
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      )}
    </div>
  );
}

export function AuthModal({ open, onClose, initialView = "login" }: AuthModalProps) {
  const [view, setView] = useState<"login" | "register">(initialView);
  const [isPending, setIsPending] = useState(false);
  const { login, register } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regBirthDate, setRegBirthDate] = useState("");
  const [regTerms, setRegTerms] = useState(false);

  function handleOpenChange(isOpen: boolean) {
    if (!isOpen) onClose();
  }

  function switchView(v: "login" | "register") {
    setView(v);
  }

  function parseServerError(err: any, fallback: string): string {
    try {
      const raw = err?.message ?? "";
      const jsonStart = raw.indexOf("{");
      if (jsonStart !== -1) {
        const parsed = JSON.parse(raw.slice(jsonStart));
        if (parsed.errors?.length) return parsed.errors[0].message;
        if (parsed.message) return parsed.message;
      }
    } catch {
      // ignore parse failures
    }
    return fallback;
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);
    try {
      await login(loginEmail, loginPassword);
      onClose();
      setLocation("/perfil");
    } catch (err: any) {
      const msg = parseServerError(err, "Erro ao fazer login. Tente novamente.");
      toast({ title: "Erro ao entrar", description: msg, variant: "destructive" });
    } finally {
      setIsPending(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!regTerms) {
      toast({ title: "Atenção", description: "Você deve aceitar os termos de uso.", variant: "destructive" });
      return;
    }
    setIsPending(true);
    try {
      await register({
        name: regName,
        username: regEmail,
        password: regPassword,
        birth_date: regBirthDate,
        terms_accepted: true,
      });
      toast({ title: "Cadastro realizado!", description: "Agora faça login para continuar." });
      setRegName("");
      setRegEmail("");
      setRegPassword("");
      setRegBirthDate("");
      setRegTerms(false);
      switchView("login");
    } catch (err: any) {
      const msg = parseServerError(err, "Erro ao criar conta. Tente novamente.");
      toast({ title: "Erro no cadastro", description: msg, variant: "destructive" });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="p-0 gap-0 bg-white rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3)] max-w-[620px] w-full overflow-hidden border-0">
        <div className="flex gap-12 items-center justify-center p-8">
          <div className="shrink-0 hidden sm:block">
            <img
              src={imgSimboloLaranja}
              alt="Jornada Milhas"
              className="w-[150px] h-[150px] object-contain"
            />
          </div>

          <div className="flex flex-col gap-8 w-full max-w-[270px]">
            {view === "login" ? (
              <>
                <h2
                  className="text-black text-[32px] font-normal leading-10"
                  style={{ fontFamily: "'Roboto', sans-serif", fontVariationSettings: "'wdth' 100" }}
                >
                  Login
                </h2>

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                  <FloatingInput
                    id="login-email"
                    label="Email ou CPF"
                    type="email"
                    value={loginEmail}
                    onChange={setLoginEmail}
                    required
                  />
                  <FloatingInput
                    id="login-password"
                    label="Senha"
                    type="password"
                    value={loginPassword}
                    onChange={setLoginPassword}
                    required
                  />
                  <button
                    type="submit"
                    disabled={isPending}
                    data-testid="btn-entrar-modal"
                    className="w-full bg-[#6750a4] text-white text-sm font-medium py-[10px] px-6 rounded-[100px] hover:bg-[#5b44a0] disabled:opacity-60 transition-colors"
                  >
                    {isPending ? "Entrando..." : "Entrar"}
                  </button>
                </form>

                <p className="text-sm text-[#49454f] text-center">
                  Não tem conta?{" "}
                  <button
                    type="button"
                    onClick={() => switchView("register")}
                    data-testid="link-cadastrar"
                    className="text-[#6750a4] font-medium hover:underline"
                  >
                    Clique aqui para se cadastrar
                  </button>
                </p>
              </>
            ) : (
              <>
                <h2
                  className="text-black text-[32px] font-normal leading-10"
                  style={{ fontFamily: "'Roboto', sans-serif", fontVariationSettings: "'wdth' 100" }}
                >
                  Cadastro
                </h2>

                <form onSubmit={handleRegister} className="flex flex-col gap-4">
                  <FloatingInput
                    id="reg-name"
                    label="Nome completo"
                    value={regName}
                    onChange={setRegName}
                    required
                  />
                  <FloatingInput
                    id="reg-email"
                    label="Email"
                    type="email"
                    value={regEmail}
                    onChange={setRegEmail}
                    required
                  />
                  <div className="flex flex-col gap-1">
                    <FloatingInput
                      id="reg-password"
                      label="Senha"
                      type="password"
                      value={regPassword}
                      onChange={setRegPassword}
                      required
                    />
                    <span className="text-[11px] text-[#49454f] pl-1">Mínimo de 6 caracteres</span>
                  </div>
                  <div className="relative w-full">
                    <input
                      id="reg-birth-date"
                      type="date"
                      value={regBirthDate}
                      onChange={(e) => setRegBirthDate(e.target.value)}
                      required
                      data-testid="input-reg-birth-date"
                      className="w-full border-2 border-[#6750a4] rounded-[4px] px-4 pt-5 pb-2 text-[#1d1b20] text-base outline-none bg-white"
                    />
                    <label
                      htmlFor="reg-birth-date"
                      className="absolute left-4 top-1 text-[11px] text-[#6750a4] font-medium pointer-events-none"
                    >
                      Data de nascimento
                    </label>
                  </div>

                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={regTerms}
                      onChange={(e) => setRegTerms(e.target.checked)}
                      data-testid="checkbox-terms"
                      className="mt-0.5 accent-[#6750a4] w-4 h-4 shrink-0"
                    />
                    <span className="text-xs text-[#49454f] leading-5">
                      Aceito os{" "}
                      <span className="text-[#6750a4] font-medium">termos de uso</span>
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={isPending}
                    data-testid="btn-cadastrar-modal"
                    className="w-full bg-[#6750a4] text-white text-sm font-medium py-[10px] px-6 rounded-[100px] hover:bg-[#5b44a0] disabled:opacity-60 transition-colors"
                  >
                    {isPending ? "Cadastrando..." : "Cadastrar"}
                  </button>
                </form>

                <p className="text-sm text-[#49454f] text-center">
                  Já tem conta?{" "}
                  <button
                    type="button"
                    onClick={() => switchView("login")}
                    data-testid="link-login"
                    className="text-[#6750a4] font-medium hover:underline"
                  >
                    Fazer login
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
