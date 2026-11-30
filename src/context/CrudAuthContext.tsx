import { createContext, useContext, useState, ReactNode } from 'react';

const USUARIO_VALIDO = 'admin';
const SENHA_VALIDA = 'admin123';

type CrudAuthContextType = {
  logado: boolean;
  erro: string;
  login: (usuario: string, senha: string) => boolean;
  logout: () => void;
};

const CrudAuthContext = createContext<CrudAuthContextType | null>(null);

export function CrudAuthProvider({ children }: { children: ReactNode }) {
  const [logado, setLogado] = useState(false);
  const [erro, setErro] = useState('');

  function login(usuario: string, senha: string): boolean {
    if (usuario === USUARIO_VALIDO && senha === SENHA_VALIDA) {
      setLogado(true);
      setErro('');
      return true;
    }
    setErro('Usuário ou senha inválidos.');
    return false;
  }

  function logout() {
    setLogado(false);
    setErro('');
  }

  return (
    <CrudAuthContext.Provider value={{ logado, erro, login, logout }}>
      {children}
    </CrudAuthContext.Provider>
  );
}

export function useCrudAuth() {
  const ctx = useContext(CrudAuthContext);
  if (!ctx) throw new Error('useCrudAuth deve ser usado dentro de CrudAuthProvider');
  return ctx;
}
