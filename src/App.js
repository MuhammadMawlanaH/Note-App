import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import { Navigate } from "react-router-dom";
import Notes from "./Components/Notes";
import EditNotes from "./Components/EditNotes";

function App() {
	// const [notesData, setNotesData] = useState([]);

	const [notesData, setNotesData] = useState(() => {
		const saveNotes = localStorage.getItem("notes");
		return saveNotes ? JSON.parse(saveNotes) : [];
	});

	const addNotes = (title, content) => {
		const newNote = {
			id: nanoid(),
			title: title,
			content: content,
			date: new Date().toLocaleDateString(),
		};

		const newNotes = [...notesData, newNote];
		setNotesData(newNotes);
	};

	// SAVE notes
	useEffect(() => {
		localStorage.setItem("notes", JSON.stringify(notesData));
	}, [notesData]);

	const deleteNotes = (id) => {
		const deleteNote = notesData.filter((note) => note.id !== id);
		setNotesData(deleteNote);
	};
	return (
		<Router>
			<Routes>
				<Route path="/" element={<Navigate to="/Notes" />}></Route>
				<Route
					path="/Notes"
					element={
						<Notes
							onClickAdd={addNotes}
							notes={notesData}
							onDelete={deleteNotes}
						/>
					}
				></Route>
				<Route path="/Edit" element={<EditNotes onClickAdd={addNotes} />} />
			</Routes>
		</Router>
	);
}

export default App;
