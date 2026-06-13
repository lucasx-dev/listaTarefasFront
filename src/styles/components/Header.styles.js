import styled from 'styled-components';

export const HeaderWrapper = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
`;

export const TituloGrupo = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Titulo = styled.h1`
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text};
`;

export const Subtitulo = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-top: 2px;
`;

export const BotaoTema = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.text};
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.1s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }

  &:active {
    transform: scale(0.96);
  }
`;
