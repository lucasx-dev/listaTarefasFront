import {
	Item,
	ItemEsquerda,
	Checkbox,
	TextoTarefa,
	BotaoRemover,
} from "../styles/components/Tarefa.styles";

function TarefaItem({ tarefa, onAlternarConcluida, onRemoverTarefa }) {
	return (
		<Item>
			<ItemEsquerda>
				<Checkbox
					type="checkbox"
					checked={tarefa.concluida}
					onChange={() => onAlternarConcluida(tarefa.id)}
					aria-label={`Marcar "${tarefa.texto}" como concluída`}
				/>
				<TextoTarefa $concluida={tarefa.concluida}>{tarefa.texto}</TextoTarefa>
			</ItemEsquerda>

			<BotaoRemover
				onClick={() => onRemoverTarefa(tarefa.id)}
				aria-label={`Remover "${tarefa.texto}"`}
				title="Remover tarefa"
			>
				<ion-icon name="trash-outline"></ion-icon>
			</BotaoRemover>
		</Item>
	);
}

export default TarefaItem;
