import { Link } from "react-router-dom";
import JournalPlus from "../assets/JournalPlus.svg";
import Card from "./Card";
import EditNotes from "./EditNotes";

export default function Notes({ notes, onDelete }) {
	if (notes.length === 0) {
		return (
			<div className="flex flex-col justify-center items-center bg-slate-800 w-full h-screen p-12">
				<div className="flex flex-col justify-center items-center bg-blue-500 w-full h-full rounded-lg p-4 gap-8">
					<h1 className="self-start text-2xl text-white font-bold border-b-2 border-white">
						Notes
					</h1>
					<div className="grow flex flex-wrap gap-4 justify-center items-center">
						<h1 className="text-center font-semibold text-lg text-slate-400">
							📋<br></br>You dont have Notes yet
						</h1>
					</div>
					<Link
						className="self-end flex flex-row justify-center items-center gap-2 bg-slate-800 px-4 py-2 text-white font-bold hover:bg-slate-500 duration-200 ease-in rounded-lg"
						to="/Edit"
					>
						New Notes <img src={JournalPlus}></img>
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col justify-center items-center bg-slate-800 w-full h-screen p-12">
			<div className="flex flex-col justify-center items-center bg-blue-500 w-full h-full rounded-lg p-4 gap-8">
				<h1 className="self-start text-2xl text-white font-bold border-b-2 border-white">
					Notes
				</h1>
				<div className="grow flex flex-wrap gap-4 justify-center items-center">
					{notes.map((note) => (
						<Card
							key={note.id}
							id={note.id}
							title={note.title}
							content={note.content}
							date={note.date}
							onClickDelete={onDelete}
						/>
					))}
				</div>
				<Link
					className="self-end flex flex-row justify-center items-center gap-2 bg-slate-800 px-4 py-2 text-white font-bold hover:bg-slate-500 duration-200 ease-in rounded-lg"
					to="/Edit"
				>
					New Notes <img src={JournalPlus}></img>
				</Link>
			</div>
		</div>
	);
}
