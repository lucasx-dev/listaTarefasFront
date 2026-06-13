import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    min-height: 100%;
  }

  body {
    font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
    background-color: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    transition: background-color 0.25s ease, color 0.25s ease;
    -webkit-font-smoothing: antialiased;
  }

  button {
    font-family: inherit;
  }

  ::selection {
    background: ${({ theme }) => theme.primary};
    color: #fff;
  }
`;
