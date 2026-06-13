import {
	HeaderWrapper,
	TituloGrupo,
	Titulo,
	Subtitulo,
	BotaoTema,
} from "../styles/components/Header.styles";

function Header({ tema, onAlternarTema }) {
	const escuro = tema === "dark";

	return (
		<HeaderWrapper>
			<TituloGrupo>
				<Titulo>Minhas Tarefas</Titulo>
				<Subtitulo>
					Organize suas tarefas de forma simples e eficiente
				</Subtitulo>
			</TituloGrupo>

			<BotaoTema
				onClick={onAlternarTema}
				aria-label="Alternar tema justify-content: center; align-items: center;"
			>
				{escuro ? " Claro" : " Escuro"}
				{escuro == true ? (
					<ion-icon name="sunny-outline"></ion-icon>
				) : (
					<ion-icon name="moon-outline"></ion-icon>
				)}
			</BotaoTema>
		</HeaderWrapper>
	);
}

export default Header;
