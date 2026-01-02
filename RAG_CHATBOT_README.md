# RAG Chatbot for Robotics Lab Documentation

This project implements a Retrieval-Augmented Generation (RAG) chatbot that can answer questions about the four modules of the Physical AI & Humanoid Robotics Lab.

## Overview

The RAG chatbot combines:
- Documentation from all four modules
- Vector embeddings for semantic search
- Language model for generating responses

## Architecture

- **Frontend**: Docusaurus-based documentation site
- **Vector Store**: ChromaDB for document embeddings
- **Language Model**: OpenAI GPT (or open-source alternative)
- **Interface**: React-based chat component

## Setup Instructions

### 1. Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key (optional, for production)

### 2. Installation

```bash
npm install
npm install langchain @langchain/openai @langchain/community @langchain/core chromadb pdf-parse node-fetch
```

### 3. Vector Database Setup

To initialize the vector database with documentation:

```bash
# First, start ChromaDB server
npx chroma

# Then run the initialization script
node initializeVectorDB.js
```

### 4. Running the Application

```bash
npm start
```

The application will be available at http://localhost:3000

The RAG chatbot will be accessible at http://localhost:3000/rag-chat

## Implementation Details

### Components

1. **Document Loader** (`src/utils/documentLoader.js`): Loads all markdown documentation files
2. **Vector Store** (`src/components/RagChat/vectorStore.js`): Handles document embeddings and similarity search
3. **RAG Service** (`src/components/RagChat/ragChatService.js`): Orchestrates the RAG process
4. **Chat UI** (`src/components/RagChat/RagChat.js`): Provides the user interface for the chatbot
5. **API Mock** (`src/pages/api/queryVectorStore.js`): Simulates backend API calls

### Modules Covered

The chatbot has access to documentation from all four modules:

1. **Module 1**: The Robotic Nervous System (ROS 2)
2. **Module 2**: The Digital Twin (Gazebo & Unity)
3. **Module 3**: The AI-Robot Brain (NVIDIA Isaac™)
4. **Module 4**: Vision-Language-Action (VLA)

## Production Deployment

For production deployment:

1. Set up a dedicated ChromaDB server
2. Configure your OpenAI API key as an environment variable
3. Build the Docusaurus site: `npm run build`
4. Serve the static files using your preferred hosting solution

## Customization

You can customize the chatbot by:

- Adding more documentation files to the `docs/` directory
- Adjusting the vector store settings in `vectorStore.js`
- Modifying the chat UI in `RagChat.js`
- Updating the response generation logic in `ragChatService.js`

## Troubleshooting

- If the chatbot returns "I'm sorry, but I'm currently unable to access the documentation", ensure that:
  - The vector database is properly initialized
  - The API endpoint is accessible
  - All required dependencies are installed