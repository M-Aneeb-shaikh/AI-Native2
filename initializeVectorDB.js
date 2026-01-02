// Script to initialize the vector store with documentation
// This should be run separately to populate the vector database
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { OpenAIEmbeddings } from "@langchain/openai";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { loadAllDocs } from "./src/utils/documentLoader";

const initializeVectorDatabase = async () => {
  try {
    console.log("Loading documents...");
    const docs = await loadAllDocs();
    
    console.log(`Loaded ${docs.length} documents`);
    
    // Split documents into chunks
    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    
    const splitDocs = await textSplitter.splitDocuments(docs);
    console.log(`Split into ${splitDocs.length} chunks`);
    
    // Initialize embeddings
    // Make sure to set OPENAI_API_KEY environment variable
    const embeddings = new OpenAIEmbeddings({
      model: "text-embedding-3-small",
    });
    
    console.log("Creating vector store...");
    // Create ChromaDB collection
    const vectorStore = await Chroma.fromDocuments(splitDocs, embeddings, {
      collectionName: "robotics_docs",
      url: "http://localhost:8000", // Default ChromaDB URL
    });
    
    console.log("Vector store initialized successfully!");
    console.log("Collection name: robotics_docs");
    
    // Close the connection
    await vectorStore.end();
    
  } catch (error) {
    console.error("Error initializing vector database:", error);
  }
};

// Run the initialization
if (require.main === module) {
  initializeVectorDatabase();
}