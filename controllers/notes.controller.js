const mongoose = require("mongoose");
const Notes = require("../models/notes.schema");

exports.createNotes = async (req, resp) => {
  try {
    const user = req.user._id;
    if (!user) {
      return resp.status(401).json({ message: "Login first" });
    }

    const { title, content } = req.body;
    if (!title || !content) {
      return resp.status(400).json({ message: "All fields are required" });
    }

    const data = await Notes.create({
      user,
      title,
      content,
    });

    return resp.status(201).json({ message: "Note created", data });
  } catch (err) {
    console.log(err);
    return resp.status(500).json({ message: "Internal server error", err });
  }
};

exports.getUserNotes = async (req, resp) => {
  try {
    const user = req.user._id;
    if (!user) {
      return resp.status(401).json({ message: "Login first" });
    }

    const data = await Notes.find({ user: user });
    if (data.length < 1) {
      return resp.status(200).json({ message: "No Notes found" });
    }

    return resp.status(200).json({ message: "Notes fetched", data });
  } catch (err) {
    console.log(err);
    return resp.status(500).json({ message: "Internal server error", err });
  }
};

exports.editNotes = async (req, resp) => {
  try {
    const user = req.user._id;
    if (!user) {
      return resp.status(401).json({ message: "Login first" });
    }

    const { id } = req.params;

    const { title, content } = req.body;
    if (!title || !content) {
      return resp.status(400).json({ message: "All fields are required" });
    }

    const updatedData = { title, content };
    const data = await Notes.findOneAndUpdate(
      { _id : id, user },
      { $set: updatedData },
      { returnDocument : "after" },
    );

    if (!data) {
      return resp.status(404).json({ message: "No Note found" });
    }

    return resp.status(200).json({ message: "Notes updated", data });
  } catch (err) {
    console.log(err);
    return resp.status(500).json({ message: "Internal server error", err });
  }
};

exports.deleteNotes = async (req, resp) => {
  try {
    const user = req.user._id;
    if (!user) {
      return resp.status(401).json({ message: "Login first" });
    }

    const { id } = req.params;
    const data = await Notes.findByIdAndDelete(id);
    if (!data) {
      return resp.status(404).json({ message: "No Note found" });
    }

    return resp.status(200).json({ message: "Notes deleted", data });
  } catch (err) {
    console.log(err);
    return resp.status(500).json({ message: "Internal server error", err });
  }
};

exports.searchNotes = async (req, resp) => {
  try {
    const user = req.user._id;
    if (!user) {
      return resp.status(401).json({ message: "Login first" });
    }

    const { query } = req.query;

    const data = await Notes.aggregate([
      {
        $search: {
          index: "default",
          text: {
            query: query,
            path: ["title", "content"],
          },
        },
      },
      {
        $match: {
          user: new mongoose.Types.ObjectId(user),
        },
      },
    ]);

    return resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
    return resp.status(500).json({ message: "Internal server error", err });
  }
};

exports.getDetailsForEdit = async (req , resp) => {
  try{
    const {id} = req.params;

    const data = await Notes.findOne({_id : id});
    if(!data){
      return resp.status(404).json({message : "No data found"});
    }

    return resp.status(200).json({message : "success" , data});
  } catch(err){
    console.log(err);
    resp.status(500).json({message : "Internal server error" , err})
  }
}