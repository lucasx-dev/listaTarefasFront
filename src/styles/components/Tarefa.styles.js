import styled from 'styled-components';

export const Pagina = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 48px 20px;
`;

export const Container = styled.main`
  width: 100%;
  max-width: 560px;
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 12px 30px ${({ theme }) => theme.shadow};
  transition: background-color 0.25s ease, border-color 0.25s ease;
`;

/* ----- Formulário ----- */

export const Form = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
`;

export const Input = styled.input`
  flex: 1;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.text};
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.textSecondary};
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const BotaoAdicionar = styled.button`
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.1s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.primaryHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

/* ----- Filtros ----- */

export const BarraFiltros = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`;

export const BotaoFiltro = styled.button`
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid ${({ theme, $ativo }) => ($ativo ? theme.primary : theme.border)};
  background: ${({ theme, $ativo }) => ($ativo ? theme.primary : 'transparent')};
  color: ${({ theme, $ativo }) => ($ativo ? '#ffffff' : theme.textSecondary)};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme, $ativo }) => ($ativo ? '#ffffff' : theme.primary)};
  }
`;

export const Contador = styled.span`
  font-size: 0.7rem;
  opacity: 0.8;
`;

/* ----- Lista de tarefas ----- */

export const Lista = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
`;

export const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 4px;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  &:last-child {
    border-bottom: none;
  }
`;

export const ItemEsquerda = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

export const Checkbox = styled.input`
  width: 20px;
  height: 20px;
  min-width: 20px;
  cursor: pointer;
  accent-color: ${({ theme }) => theme.primary};
`;

export const TextoTarefa = styled.span`
  font-size: 0.95rem;
  color: ${({ theme, $concluida }) => ($concluida ? theme.completedText : theme.text)};
  text-decoration: ${({ $concluida }) => ($concluida ? 'line-through' : 'none')};
  word-break: break-word;
`;

export const BotaoRemover = styled.button`
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 1.1rem;
  line-height: 1;
  padding: 6px 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background: ${({ theme }) => theme.danger}1a;
    color: ${({ theme }) => theme.danger};
  }
`;

export const ListaVazia = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
  padding: 32px 0;
`;
