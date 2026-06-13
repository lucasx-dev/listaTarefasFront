import { BarraFiltros, BotaoFiltro, Contador } from '../styles/components/Tarefa.styles';

const OPCOES_FILTRO = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'ativas', rotulo: 'Ativas' },
  { valor: 'concluidas', rotulo: 'Concluídas' },
];

function Filtros({ filtroAtual, onMudarFiltro, contagens }) {
  return (
    <BarraFiltros>
      {OPCOES_FILTRO.map(({ valor, rotulo }) => (
        <BotaoFiltro
          key={valor}
          $ativo={filtroAtual === valor}
          onClick={() => onMudarFiltro(valor)}
        >
          {rotulo}
          <Contador>{contagens[valor]}</Contador>
        </BotaoFiltro>
      ))}
    </BarraFiltros>
  );
}

export default Filtros;
