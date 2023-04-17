import React, { useEffect, useState  } from 'react';
import logo from './logo.svg';
import { Button, Col, Container, Nav, Row, Spinner } from 'react-bootstrap';
import { Note as NoteModel } from './models/note';
import Note from './components/Note';
import styles from "./styles/NotesPage.module.css";
import styleUtils from "./styles/utils.module.css";
import * as NotesApi from "./network/notes_api";
import AddEditNoteDialog from './components/AddEditNoteDialogProps';
import { FaPlus } from "react-icons/fa";

import Navbar from 'react-bootstrap/Navbar';

function BrandExample() {
  return (
    <>
      <Navbar bg="light">
        <Container>
          <Navbar.Brand href="#home">Brand link</Navbar.Brand>
        </Container>
      </Navbar>
      <br />
      <Navbar bg="light">
        <Container>
          <Navbar.Brand>Brand text</Navbar.Brand>
        </Container>
      </Navbar>
      <br />
      <Navbar bg="dark">
        <Container>
          <Navbar.Brand href="#home">
            <img
              src="/logo.svg"
              width="30"
              height="30"
              className="d-inline-block align-top"
              alt="React Bootstrap logo"
            />
          </Navbar.Brand>
        </Container>
      </Navbar>
      <br />
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="/logo.svg"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            React Bootstrap
          </Navbar.Brand>
        </Container>
      </Navbar>
    </>
  );
}

function App() {
  const [clickCount, setClickCount] = useState(0);
  const [notes, setNotes] = useState<NoteModel[]>([]);
  const [notesLoading, setNotesLoading] = useState(true);
  const [showNotesLoadingError, setShowNotesLoadingError] = useState(false);

  const [showAddNoteDialog, setShowAddNoteDialog] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState<NoteModel|null>(null);

  useEffect(() => {
    async function loadNotes() {
      try {
        setShowNotesLoadingError(false);
        setNotesLoading(true);

        const notes = await NotesApi.fetchNotes();
        setNotes(notes);

      } catch(error) {
        console.error(error);
        setShowNotesLoadingError(true);

      } finally {
        setNotesLoading(false);
      }

    }

    loadNotes();
  }, []);

  async function deleteNote(note: NoteModel) {
    try {
      await NotesApi.deleteNote(note._id);
      setNotes(notes.filter(existingNote => existingNote._id !== note._id));
    } catch (error) {
      console.error(error);
      alert(error);
    }
  }

  const notesGrid = 
    
  <Row xs={1} md={2} xl={3} className={`g-4 ${styles.noteGrid}`}>

    {notes.map(note => (
      <Col key={note._id}>
        <Note
          note={note}
          className={styles.note}
          onNoteClicked={setNoteToEdit}
          onDeleteNoteClicked={deleteNote} />
      </Col>
    ))}

  </Row>


  return (
    <Container className={styles.notesPage}>
      
      <Button className={`mb-4 ${styleUtils.blockCenter} ${styleUtils.flexCenter}`}
      onClick={() => 
      setShowAddNoteDialog(true)}>
        <FaPlus /> Add new note
      </Button>

        {notesLoading && <Spinner animation='border' variant='primary' />}
        {showNotesLoadingError && <p>Error! Try refreshing again?</p>}
        {!notesLoading && !showNotesLoadingError &&
        <>
        {
          notes.length > 0
           ? notesGrid
           : <p>Nothing to show yet.</p>
        }
        </>}


      { showAddNoteDialog &&
        <AddEditNoteDialog 
        onDismiss={() => setShowAddNoteDialog(false)}
        onNoteSaved={(newNote) => {
          setNotes([...notes, newNote]);
          setShowAddNoteDialog(false);
        }}/>
      }
      
      {noteToEdit && 
      <AddEditNoteDialog
      noteToEdit={noteToEdit}
      onDismiss={() => setNoteToEdit(null)}
      onNoteSaved={(updateNote) => {
        setNotes(notes.map(existingNote => existingNote._id === updateNote._id ? updateNote : existingNote));
        setNoteToEdit(null);
      }}
      />
      }
    </Container>
  );
}

export default App;
