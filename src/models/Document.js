import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({

    workspace:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Workspace',
        required: true
    },
    title: {
        type: String,
        required: true,
        default: "Untitled Document"
    },
  content: { 
    type: String,
    default: ""
  },
  createdBy :{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lastModifiedBy :{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'    },
},
    {timestamps: true}
 
);

const Document = mongoose.model('Document', documentSchema);
export default Document;
