import { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './styles/themes';
import { GlobalStyle } from './styles/GlobalStyle';
import { Pagina, Container, Lista, ListaVazia } from './styles/components/Tarefa.styles';

import Header from './components/Header';
import FormularioTarefa from './components/FormularioTarefa';
import Filtros from './components/Filtros';
import TarefaItem from './components/TarefaItem';

function App() {
  const [tema, setTema] = useState('light');
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState('todas');

  function alternarTema() {
    setTema((temaAtual) => (temaAtual === 'light' ? 'dark' : 'light'));
  }

  function adicionarTarefa(texto) {
    const novaTarefa = {
      id: crypto.randomUUID(),
      texto,
      concluida: false,
    };
    setTarefas((tarefasAtuais) => [...tarefasAtuais, novaTarefa]);
  }

  function alternarConcluida(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  }

  function removerTarefa(id) {
    setTarefas((tarefasAtuais) => tarefasAtuais.filter((tarefa) => tarefa.id !== id));
  }

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === 'ativas') return !tarefa.concluida;
    if (filtro === 'concluidas') return tarefa.concluida;
    return true;
  });

  const contagens = {
    todas: tarefas.length,
    ativas: tarefas.filter((tarefa) => !tarefa.concluida).length,
    concluidas: tarefas.filter((tarefa) => tarefa.concluida).length,
  };

  return (
    <ThemeProvider theme={tema === 'dark' ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Pagina>
        <Container>
          <Header tema={tema} onAlternarTema={alternarTema} />

          <FormularioTarefa onAdicionarTarefa={adicionarTarefa} />

          <Filtros
            filtroAtual={filtro}
            onMudarFiltro={setFiltro}
            contagens={contagens}
          />

          {tarefasFiltradas.length === 0 ? (
            <ListaVazia>
              {filtro === 'todas'
                ? 'Nenhuma tarefa ainda. Adicione a primeira acima!'
                : 'Nenhuma tarefa encontrada para este filtro.'}
            </ListaVazia>
          ) : (
            <Lista>
              {tarefasFiltradas.map((tarefa) => (
                <TarefaItem
                  key={tarefa.id}
                  tarefa={tarefa}
                  onAlternarConcluida={alternarConcluida}
                  onRemoverTarefa={removerTarefa}
                />
              ))}
            </Lista>
          )}
        </Container>
      </Pagina>
    </ThemeProvider>
  );
}

export default App;
