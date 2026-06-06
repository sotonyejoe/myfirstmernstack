import { Note } from "../models/noteModel.js";

export const createNote = async (data) => {
  return await Note.create(data);
};

export const getAllNotes = async () => {
  return await Note.find();
};

export const getNoteById = async (id) => {
  return await Note.findById(id);
};

export const updateNote = async (id, data) => {
  return await Note.findByIdAndUpdate(id, data, { new: true });
};

export const deleteNote = async (id) => {
  return await Note.findByIdAndDelete(id);
};