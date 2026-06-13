import { useState } from 'react';
import { Form, Input, BotaoAdicionar } from '../styles/components/Tarefa.styles';

function FormularioTarefa({ onAdicionarTarefa }) {
  const [texto, setTexto] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();

    const valor = texto.trim();
    if (!valor) return;

    onAdicionarTarefa(valor);
    setTexto('');
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="O que você precisa fazer?"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        aria-label="Nova tarefa"
      />
      <BotaoAdicionar type="submit" disabled={!texto.trim()}>
        Adicionar
      </BotaoAdicionar>
    </Form>
  );
}

export default FormularioTarefa;
