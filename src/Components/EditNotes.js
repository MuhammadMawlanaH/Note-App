import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import JournalSave from "../assets/JournalPlus.svg";

export default function EditNotes({ onClickAdd }) {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");

	const onTitleChange = (e) => {
		setTitle(e.target.value);
	};

	const onNotesChange = (e) => {
		setContent(e.target.value);
	};

	return (
		<div className="flex flex-col justify-center items-center bg-slate-800 p-12 h-screen">
			<div className="flex flex-col justify-center items-center gap-2 p-8 bg-blue-500 h-full w-full rounded-lg">
				<input
					className="self-start border-2 border-slate-700 px-2 py-1 rounded-lg"
					placeholder="Title"
					onChange={onTitleChange}
					value={title}
				></input>
				<textarea
					className="border-2 border-slate-700 w-full p-4 rounded-lg"
					placeholder="Write your notes here..."
					rows="30"
					onChange={onNotesChange}
					value={content}
				></textarea>
				<Link
					className="flex flex-row justify-center items-center gap-2 self-end bg-slate-800 text-white font-semibold px-4 py-2 rounded-lg hover:bg-slate-500 duration-200 ease-in"
					to="/Notes"
					onClick={() => onClickAdd(title, content)}
				>
					Save Notes <img src={JournalSave}></img>
				</Link>
			</div>
		</div>
	);
}
