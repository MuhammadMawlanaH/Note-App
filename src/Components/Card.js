import Trash from "../assets/Trash.svg";

export default function Card({ id, title, content, date, onClickDelete }) {
	return (
		<div className="flex flex-col justify-center items-center gap-2 h-80 w-80 bg-slate-300 p-4">
			<h1 className="self-start text-lg font-bold">{title}</h1>
			<p className="grow text-base font-medium">{content}</p>
			<div className="flex flex-row justify-between items-center w-full">
				<span className="font-semibold text-sm">{date}</span>
				<button
					className="bg-blue-500 p-4 rounded-full"
					onClick={() => onClickDelete(id)}
				>
					<img src={Trash}></img>
				</button>
			</div>
		</div>
	);
}
