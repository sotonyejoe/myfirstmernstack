import * as noteService from "../services/noteServices.js";

export const createNote = async (req, res) => {
  const note = await noteService.createNote(req.body);
  res.status(201).json(note);
};

export const getNotes = async (req, res) => {
  const notes = await noteService.getAllNotes();
  res.json(notes);
};

export const getNote = async (req, res) => {
  const note = await noteService.getNoteById(req.params.id);
  res.json(note);
};

export const updateNote = async (req, res) => {
  const note = await noteService.updateNote(req.params.id, req.body);
  res.json(note);
};

export const deleteNote = async (req, res) => {
  await noteService.deleteNote(req.params.id);
  res.json({ message: "Deleted successfully" });
};