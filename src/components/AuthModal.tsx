import React, { useState } from 'react';
import { 
  X, 
  User as UserIcon, 
  Mail, 
  Lock, 
  Phone, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Shield
} from 'lucide-react';
import { RoyalLogo } from './RoyalLogo';
import { authService } from '../services/authService';
import { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  initialTab?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialTab = 'login',
}) => {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  
  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register form
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');

  // States
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!loginEmail || !loginPassword) {
      setErrorMsg('Por favor, informe seu e-mail e senha.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await authService.login(loginEmail, loginPassword);
      if (res.success && res.user) {
        setSuccessMsg(`Bem-vindo de volta, ${res.user.name.split(' ')[0]}!`);
        setTimeout(() => {
          onLoginSuccess(res.user!);
          onClose();
        }, 600);
      } else {
        setErrorMsg(res.error || 'Credenciais inválidas. Tente novamente.');
      }
    } catch {
      setErrorMsg('Erro inesperado ao realizar login.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!registerName || !registerEmail || !registerPassword) {
      setErrorMsg('Preencha os campos obrigatórios.');
      return;
    }

    if (registerPassword.length < 6) {
      setErrorMsg('A senha deve conter no mínimo 6 caracteres.');
      return;
    }

    if (registerPassword !== registerConfirmPassword) {
      setErrorMsg('As senhas digitadas não coincidem.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await authService.register({
        name: registerName,
        email: registerEmail,
        phone: registerPhone,
        password: registerPassword,
      });

      if (res.success && res.user) {
        setSuccessMsg('Cadastro realizado com sucesso! Conectando...');
        setTimeout(() => {
          onLoginSuccess(res.user!);
          onClose();
        }, 700);
      } else {
        setErrorMsg(res.error || 'Não foi possível concluir o cadastro.');
      }
    } catch {
      setErrorMsg('Erro inesperado no cadastro.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoAdmin = () => {
    const admin = authService.loginAsDemoAdmin();
    setSuccessMsg('Acesso Administrativo liberado!');
    setTimeout(() => {
      onLoginSuccess(admin);
      onClose();
    }, 500);
  };

  const handleDemoCustomer = () => {
    const cust = authService.loginAsDemoCustomer();
    setSuccessMsg('Acesso como Cliente liberado!');
    setTimeout(() => {
      onLoginSuccess(cust);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-[#0b0c12] border border-white/15 shadow-2xl relative overflow-hidden text-zinc-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gold Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c59b27] to-transparent" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="pt-8 pb-4 px-8 text-center flex flex-col items-center">
          <RoyalLogo size="sm" className="mb-2" />
          <h3 className="font-['Cinzel'] text-xl text-white tracking-[0.15em] font-normal">
            ROYAL TATTOO & SUPPLY
          </h3>
          <p className="text-[11px] text-zinc-400 uppercase tracking-widest font-light mt-1">
            {tab === 'login' ? 'Identificação & Acesso Seguro' : 'Criar Nova Conta de Cliente'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-white/10 px-8">
          <button
            onClick={() => {
              setTab('login');
              setErrorMsg(null);
            }}
            className={`flex-1 pb-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors relative cursor-pointer ${
              tab === 'login' ? 'text-white font-semibold' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Entrar
            {tab === 'login' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c59b27]" />
            )}
          </button>

          <button
            onClick={() => {
              setTab('register');
              setErrorMsg(null);
            }}
            className={`flex-1 pb-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors relative cursor-pointer ${
              tab === 'register' ? 'text-white font-semibold' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Cadastrar
            {tab === 'register' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c59b27]" />
            )}
          </button>
        </div>

        {/* Feedback Messages */}
        {errorMsg && (
          <div className="mx-8 mt-4 p-3 bg-red-950/40 border border-red-500/30 text-red-200 text-xs flex items-center gap-2 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mx-8 mt-4 p-3 bg-emerald-950/40 border border-emerald-500/30 text-emerald-200 text-xs flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-8 pt-6 space-y-5">
          {tab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="seu.email@exemplo.com"
                    className="w-full bg-[#13141d] border border-white/10 rounded-none pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Senha
                  </label>
                  <button
                    type="button"
                    onClick={() => alert('Para redefinir sua senha, entre em contato direto com nosso suporte no WhatsApp (61) 99664-9937.')}
                    className="text-[10px] text-[#c59b27] hover:underline cursor-pointer"
                  >
                    Esqueceu?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#13141d] border border-white/10 rounded-none pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27] transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 mt-2 bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isLoading ? 'Autenticando...' : 'Acessar Conta'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                  Nome Completo
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full bg-[#13141d] border border-white/10 rounded-none pl-10 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    placeholder="seu.email@exemplo.com"
                    className="w-full bg-[#13141d] border border-white/10 rounded-none pl-10 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                  WhatsApp / Celular
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={registerPhone}
                    onChange={(e) => setRegisterPhone(e.target.value)}
                    placeholder="(61) 99999-9999"
                    className="w-full bg-[#13141d] border border-white/10 rounded-none pl-10 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Senha
                  </label>
                  <input
                    type="password"
                    required
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    placeholder="Mín. 6 chars"
                    className="w-full bg-[#13141d] border border-white/10 rounded-none px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27] transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Confirmar
                  </label>
                  <input
                    type="password"
                    required
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                    placeholder="Repita a senha"
                    className="w-full bg-[#13141d] border border-white/10 rounded-none px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27] transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 mt-2 bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isLoading ? 'Registrando...' : 'Finalizar Cadastro'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          {/* Quick Demo Access Buttons */}
          <div className="pt-4 border-t border-white/10 space-y-2">
            <p className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 text-center">
              Acesso Rápido de Teste:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDemoAdmin}
                className="py-2 px-3 bg-[#171922] hover:bg-[#202330] border border-[#c59b27]/40 text-[#c59b27] text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Shield className="w-3 h-3 text-[#c59b27]" />
                <span>Entrar como Admin</span>
              </button>
              <button
                type="button"
                onClick={handleDemoCustomer}
                className="py-2 px-3 bg-[#171922] hover:bg-[#202330] border border-white/10 text-zinc-300 text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <UserIcon className="w-3 h-3 text-zinc-400" />
                <span>Entrar como Cliente</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
