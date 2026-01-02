@echo off
REM Start the ChromaDB server for the RAG chatbot
REM This server needs to be running for the vector store to work

echo Installing ChromaDB...
npm install -g chromadb

echo Starting ChromaDB server...
npx chroma