# LangChain, RAG, Large Vision Models & Stable Diffusion

<!-- ## Interview Questions & Answers -->

<!-- For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page. -->

## *Section 1 : LangChain — Framework, Components & Architecture*

### Q1. What is LangChain and why was it created? What problem does it solve?

LangChain is an open-source framework designed to simplify the development of
applications powered by large language models (LLMs). It was created because while
LLMs like GPT-4 are powerful, building real-world applications requires far more than
just calling an LLM API: you need to connect LLMs to external data sources, manage
conversation history, chain multiple steps together, and integrate tools and APIs.

The core problem it solves: LLMs by themselves are stateless and have fixed training
knowledge. LangChain bridges the gap between a raw LLM and a production-ready AI
application by providing modular building blocks for chains, memory, agents, and data
retrieval — allowing rapid prototyping and enterprise-grade deployment of AI apps like
chatbots, autonomous agents, and document analysis systems.

## <!-- Underline -->

### Q2. What are the 5 core components of LangChain? Explain each briefly?

▸ LLMs / Chat Models: The foundation — LangChain supports integrations with OpenAI
GPT, Anthropic Claude, Google Gemini, HuggingFace models, and open-source LLMs. It
provides a unified interface regardless of the underlying model provider.

▸ Prompts: LangChain's PromptTemplate and ChatPromptTemplate classes allow
dynamic, reusable prompt construction — embedding variables like user input, retrieved
context, or conversation history into pre-designed templates.

▸ Chains: Sequences of calls — to LLMs, tools, or data sources — that execute a
multi-step workflow. From simple LLMChain (prompt + LLM) to complex sequential and
parallel chains.

▸ Agents: Decision-making entities where the LLM itself decides which tools to call and
in what order to complete a goal. Agents are the agentic layer — they can search the
web, query databases, write files, and call APIs autonomously.

▸ Memory: LangChain provides memory modules that store and retrieve conversation
history across turns — enabling chatbots and assistants to maintain context across a
session or even across sessions.

## <!-- Underline -->

### Q3. Explain the difference between a 'Chain' and an 'Agent' in LangChain

This is a very common interview distinction question:

▸ Chain: A predefined, developer-controlled sequence of steps. The developer decides
the exact workflow — Step 1: retrieve documents, Step 2: pass to LLM, Step 3: format
output. The flow is hardcoded and deterministic. Chains are predictable and auditable.

▸ Agent: The LLM itself decides the workflow dynamically based on the goal. The
developer provides the goal and a set of tools; the agent decides which tools to call, in
what order, and when to stop. Agents are flexible and autonomous but less predictable.

Analogy: A Chain is like a recipe — fixed steps, guaranteed output. An Agent is like a
chef — given the goal 'make dinner,' they choose what to cook, what ingredients to use,
and how to prepare them on the fly.

## <!-- Underline -->

### Q4. What are LangChain 'Tools' and how do Agents use them?

Tools in LangChain are callable functions that an Agent can choose to invoke during task
execution. They extend the LLM's capabilities beyond language generation to real-world
actions.

Categories of tools:

Search Tools: Tavily Search, Google Search — allow agents to look up current
information on the web.

▸ Code Tools: Python REPL — allows agents to write and execute Python code
dynamically.

▸ Document Tools: VectorStore retrievers for RAG-based knowledge lookup.

▸ API Tools: Custom tool wrappers around any REST API (CRM, ERP, databases, etc.).

The Agent uses the LLM to reason about WHICH tool to call given the current state of
the task, calls the tool, receives the output as an 'Observation,' and decides the next
action — following the ReAct (Reasoning + Action) pattern.

##

### Q5. What types of Memory does LangChain support? When would you use each?

▸ ConversationBufferMemory: Stores the entire conversation history. Simple but can
exceed context window limits for very long conversations.

▸ ConversationBufferWindowMemory: Stores only the last K exchanges. Prevents
context overflow. Use for long-running chatbots where recent context matters most.

▸ ConversationSummaryMemory: Summarizes conversation history periodically,
reducing token usage while preserving key context. Use for long-form conversations
where exact history isn't needed.

▸ VectorStore-Backed Memory (ConversationVectorStoreMemory): Stores
conversations as embeddings in a vector database. Retrieves the most relevant past
exchanges for each new query. Use for knowledge-intensive assistants with long session
histories.

For enterprise applications: VectorStore-backed memory is the most scalable and
production-appropriate for long-lived AI assistants.

##

### Q6. How does LangChain's PromptTemplate work and why is it important for production AI systems?

PromptTemplate is a class that defines a reusable prompt structure with named input
variables. At runtime, variables are substituted with actual values to create the final
prompt sent to the LLM.

Example: template = 'You are a {role}. Answer the following question about {topic}:
{question}' — At runtime, role='financial analyst', topic='Q3 earnings', question='What
drove the revenue increase?'

Why it's critical for production:

▸ Consistency: Every call uses the same tested, validated prompt structure.
▸ Separation of Concerns: Developers maintain prompt templates separately from
application logic — easier to update, test, and version.
▸ Reusability: The same template can serve hundreds of different queries by swapping
variables.
▸ Auditability: Centralized prompt management makes it easier to track what the
system is instructing the model to do.

##

### Q7. What is LangChain Expression Language (LCEL) and what problem does it solve?

LCEL (LangChain Expression Language) is a declarative way to compose LangChain
components into chains using the pipe operator (|). It was introduced to make chain
composition more readable, more modular, and production-ready by default.

Example: chain = prompt | llm | output_parser — This creates a chain that: formats the
prompt → passes to LLM → parses the output.

What it solves: LCEL chains automatically support streaming (real-time token output),
async execution, batch processing, and easy debugging through LangSmith. It replaces
verbose, class-heavy chain definitions with clean, composable pipelines that are closer
to functional programming patterns — making them easier to maintain and scale.

##

### Q8. What is LangSmith, and how does it help in debugging and evaluating LangChain applications?

LangSmith is Anthropic's observability and evaluation platform for LangChain
applications. It provides:

▸ Tracing: Full visibility into every step of a chain or agent run — exact prompts sent,
tokens used, latency, and outputs at each step. Critical for debugging unexpected
behavior.

▸ Evaluation: Test prompts and chains against a dataset of inputs and expected
outputs. Measure accuracy, faithfulness, and response quality systematically.

▸ Prompt Hub: A centralized repository for managing, versioning, and sharing prompt
templates across teams.

▸ Production Monitoring: Track real-time performance, latency, error rates, and cost
metrics for deployed LangChain applications.

For teams building production LLM apps, LangSmith is the equivalent of application
performance monitoring (APM) tools like Datadog or New Relic — essential for
understanding system behavior at scale.

##

### Q9. Walk through how you would build a simple customer support chatbot using LangChain

▸ Step 1 — Data Preparation: Load company FAQ documents, product manuals, and
support tickets. Chunk into smaller passages.

▸ Step 2 — Embeddings & Vector Store: Use OpenAI or HuggingFace embeddings to
vectorize all chunks. Store in ChromaDB or Pinecone.

▸ Step 3 — Retriever Setup: Create a VectorStore Retriever that fetches the top-3 most
relevant chunks for any user query.

▸ Step 4 — Prompt Template: Design a RAG prompt: 'You are a helpful support agent.
Answer the user's question using ONLY the context below. If not found, say so. Context:
{context}. Question: {question}'

▸ Step 5 — Chain Construction (LCEL): chain = retriever | prompt | llm |
StrOutputParser()

▸ Step 6 — Memory Integration: Wrap the chain with
ConversationBufferWindowMemory to maintain multi-turn conversation context.

▸ Step 7 — Guardrails: Add input/output parsers to detect and block off-topic or
policy-violating queries.

##

### Q10. How does LangChain support multi-agent systems? What are the key design patterns?

LangChain supports multi-agent systems through AgentExecutor and LangGraph (its
extension for stateful, graph-based workflows):

▸ Supervisor Pattern: A central 'manager' agent receives the goal and delegates
sub-tasks to specialized sub-agents via tool calls. The manager aggregates results and
returns the final response. Best for complex tasks requiring multiple domains of
expertise.

▸ Hierarchical Agents: Multiple layers of agents — master agents delegate to mid-level
coordinators who delegate to specialized workers.

▸ LangGraph: LangChain's framework for building stateful, cyclical multi-agent
workflows as directed graphs. Each node is an agent or function; edges define control
flow. Enables agent-to-agent handoffs, loops, and conditional routing.

Use case example: A research assistant agent that routes queries — web search agent
for current events, a database agent for internal data, and a synthesis agent for
combining and formatting the final report.

##

### Q11. What are the key differences between LangChain and other frameworks like LlamaIndex or AutoGen?

▸ LangChain: General-purpose LLM application framework. Strongest in building
agents, chains, and connecting LLMs to diverse tools. Very broad ecosystem. Best for
full-stack LLM applications.

▸ LlamaIndex (formerly GPT Index): Specialized in data indexing and retrieval —
optimized for RAG systems, document querying, and connecting LLMs to
structured/unstructured data. Better indexing granularity than LangChain for pure RAG
use cases.

▸ AutoGen (Microsoft): Framework for multi-agent conversation systems where multiple
AI agents communicate with each other to accomplish tasks. Best for complex
multi-agent orchestration and agent collaboration scenarios.

In practice: LangChain for general AI apps and agents, LlamaIndex for RAG-heavy
document intelligence, AutoGen for sophisticated multi-agent systems.

##

### Q12. What are the most common mistakes developers make when first building with LangChain?

▸ Not Managing Token Limits: Not accounting for conversation history growth causing
context window overflow. Solution: Use ConversationBufferWindowMemory or
summarization memory.

▸ Poor Chunking Strategy for RAG: Using default chunk sizes without considering
document structure. Long chunks lose precision; short chunks lose context. Solution:
Experiment with chunk size and overlap for your specific document type.

▸ No Observability: Building without LangSmith tracing, making debugging nearly
impossible when unexpected outputs occur.

▸ Agent Infinite Loops: Agents that don't reach a stopping condition can call tools
indefinitely. Solution: Set max_iterations and handle agent errors gracefully.

▸ Hardcoding API Keys: Embedding credentials directly in code. Solution: Use
environment variables and secrets management.

##

### Q13. What is RAG (Retrieval-Augmented Generation)? Why is it needed and how does it work?

RAG is an AI architecture that combines information retrieval with language generation
to produce accurate, grounded, and context-aware responses. It addresses the two
biggest limitations of standalone LLMs: static knowledge (cutoff date) and hallucinations.
How it works in 3 steps:

▸ Retrieval: When a user asks a question, the system searches an external knowledge
base (vector database) and fetches the most relevant document passages using
semantic similarity search.

▸ Augmentation: The retrieved passages are injected into the LLM's prompt alongside
the user's query as additional context.

▸ Generation: The LLM generates a response grounded in both the retrieved evidence
and its trained knowledge — reducing hallucination and enabling domain-specific,
up-to-date answers.

##

### Q14. What are the 5 key reasons RAG is preferred over simply fine-tuning an LLM for enterprise knowledge tasks?

▸ No Retraining Cost: Updating knowledge only requires updating the retrieval
database — not retraining the model (which costs millions of dollars for large models).

▸ Real-time Knowledge Updates: RAG can incorporate documents added today; a
fine-tuned model's knowledge is frozen at training time.

▸ Source Transparency: RAG can cite the specific documents it retrieved, enabling
users to verify answers — critical for legal, medical, and compliance use cases.

▸ Domain Flexibility: The same RAG system can switch knowledge bases (from HR
policies to product documentation) without retraining.

▸ Reduced Hallucination: Grounding responses in retrieved, verified documents
significantly reduces the risk of the LLM generating plausible-sounding but incorrect
information.

##

### Q15. Q15. Explain the Vector Database in RAG. What is it and how does similarity search work?

A vector database is a specialized database designed to store, manage, and search
high-dimensional vector embeddings. In RAG, every document chunk is converted into a
vector embedding — a numerical representation of its semantic meaning.
How similarity search works:

▸ Document Indexing: Each document chunk is passed through an embedding model
(e.g., OpenAI's text-embedding-ada-002) to generate a vector. All vectors are stored in
the vector database.

▸ Query Embedding: When a user submits a query, it is also converted into a vector
using the same embedding model.

▸ Similarity Search: The database computes the similarity between the query vector
and all stored document vectors using metrics like cosine similarity or dot product.

▸ Top-K Retrieval: The top K most similar document chunks are returned to be included
in the LLM prompt.

##

### Q16. Compare FAISS, ChromaDB, and Pinecone for RAG deployments. Which would you choose and why?

▸ FAISS (Facebook AI Similarity Search): Open-source library — not a full database.
Stores vectors in RAM. Extremely fast with GPU support. Best for: prototyping, research,
and small-to-medium datasets with full infrastructure control and zero cost.

▸ ChromaDB: Open-source vector database with Python-first SDK. Seamless
LangChain/LlamaIndex integration. Supports persistent storage and metadata filtering.
Best for: early-stage production systems, RAG prototypes moving to production, local
and cloud deployments.

▸ Pinecone: Fully managed, cloud-native vector database (Database-as-a-Service).
Auto-scalable, high availability, zero infrastructure management. Best for: enterprise
production RAG at scale — when you need reliability, low latency, and don't want to
manage infrastructure.

Decision framework: prototype → FAISS, startup/team production → ChromaDB,
enterprise production → Pinecone (or managed alternatives like Weaviate Cloud, Qdrant
Cloud).

##

### Q17. What is 'chunking' in RAG and why is choosing the right chunking strategy critical?

Chunking is the process of splitting large documents into smaller, manageable pieces
before creating embeddings and storing them in the vector database. It is one of the
most important design decisions in RAG because:

▸ Too Small (under 100 tokens): Individual sentences or fragments lose contextual
meaning. Retrieval returns isolated facts without sufficient surrounding context for the
LLM to generate a useful answer.

▸ Too Large (over 1000 tokens): Each chunk contains too much information. The
similarity search becomes less precise — you retrieve the right document but pollute the
context with irrelevant content.
Key chunking strategies:

▸ Fixed Size with Overlap: Split by token count with 10-20% overlap between adjacent
chunks (e.g., 500 tokens, 50-token overlap). Simple and widely used.

▸ Semantic Chunking: Split at natural semantic boundaries (paragraphs, sections, topic
shifts) rather than fixed token counts.

▸ Document-Structure-Aware Chunking: For structured documents (PDFs with headers,
tables), split by structural elements to preserve meaning.

##

### Q18. What are the key evaluation metrics for a RAG system? How do you know if your RAG is working well?

Retrieval Metrics (quality of the 'R' in RAG):

▸ Hit Rate / Recall@K: Does at least one relevant document appear in the top K
retrieved results? Measures coverage.

▸ MRR (Mean Reciprocal Rank): How high does the first relevant document appear in
the ranked list? Measures ranking quality.

▸ Contextual Relevance: Are the retrieved passages semantically aligned with the
query?
Generation Metrics (quality of the 'AG' in RAG):

▸ Faithfulness: Is the generated answer grounded in the retrieved context, or is the
model adding its own hallucinated content?

▸ Answer Relevance: Does the answer actually address what the user asked?

▸ Groundedness: Can every claim in the answer be traced back to a retrieved
document?
Production tools: RAGAS (open-source RAG evaluation framework), LangSmith
evaluation, or custom LLM-as-judge evaluation pipelines.

##

### Q19. What are the main challenges and failure modes of RAG systems in production?

▸ Retrieval Failure ('Garbage In, Garbage Out'): If the retriever doesn't find the right
documents — due to poor chunking, weak embedding model, or ambiguous queries —
the LLM will either hallucinate or provide an unhelpful response.

▸ Context Window Overload: Retrieving too many chunks can exceed the LLM's context
window or 'distract' the model with irrelevant information.

▸ Missing Content: If the answer doesn't exist in the knowledge base, the system must
gracefully say so rather than generating a plausible-sounding wrong answer.

▸ Stale Data: If the vector database isn't updated when source documents change, the
RAG system will answer based on outdated information.

▸ Latency: The retrieval step adds latency. For real-time user-facing applications,
embedding query + vector search + LLM generation must complete within acceptable
response time.

▸ Multi-step Reasoning Limitations: RAG excels at lookup but struggles when
answering requires synthesizing information across many documents or performing
complex calculations.

##

### Q20. How do you design prompts specifically for a RAG system to prevent hallucinations?

The RAG prompt template is the most critical defense against hallucination. Key
elements:

▸ Explicit Grounding Instruction: 'You are a helpful assistant. Answer the question using
ONLY the information provided in the context below. Do not use any prior knowledge.'

▸ Handling Missing Information: 'If the answer cannot be found in the context, respond
exactly with: I don't have enough information from the provided documents.'

▸ Source Citation: 'After each statement, include the source document name in
brackets: [Source: Document Name].'

▸ Context Injection Template: 'Question: {user_query} Context: {retrieved_documents}
Answer in clear, concise sentences based strictly on the context:'
The key principle: never let the LLM fall back to its training knowledge when grounded
context should be the authoritative source.

##

### Q21. What is Advanced RAG? How does it differ from Naive RAG?

▸ Naive RAG: Simple pipeline — embed documents, store in vector DB, retrieve top-K
chunks, pass to LLM. Works but has significant limitations in retrieval quality and context
relevance.

Advanced RAG techniques:

▸ Query Expansion/Rewriting: Use the LLM to rephrase or expand the user's query
before retrieval to capture more relevant results. Example: 'How do I cancel?' becomes
'cancellation policy, account deletion, subscription cancellation.'

▸ Hybrid Search: Combine dense vector search (semantic similarity) with sparse
keyword search (BM25) for better recall across different query types.

▸ Re-ranking: After initial retrieval, use a cross-encoder re-ranker model to re-score and
re-order results for higher precision before passing to the LLM.

▸ Hypothetical Document Embeddings (HyDE): Generate a hypothetical answer first,
embed it, and use it to retrieve documents — often more semantically aligned than the
original query.

▸ Contextual Compression: Filter retrieved chunks to extract only the sentences most
relevant to the specific query before injecting into the prompt.

##

### Q22. How would you design a RAG system for a large financial services company with strict data privacy requirements?

▸ On-Premise Deployment: Use a self-hosted LLM (LLaMA 3, Mistral) deployed in the
company's private infrastructure. No data leaves the organization.

▸ Private Vector Database: Deploy ChromaDB, Qdrant, or Weaviate on internal servers
— never use cloud-hosted vector database services for sensitive data.

▸ Data Classification Layer: Before indexing, classify documents and restrict retrieval
based on user clearance levels (role-based access control on the vector DB).

▸ PII Scrubbing: Before chunking and embedding, automatically detect and redact PII
(names, account numbers, SSNs) using rule-based filters and NLP classifiers.

▸ Audit Logging: Log every retrieval query, retrieved document IDs, and generated
response for compliance and audit trail purposes.

▸ Air-Gapped Embedding Model: Use a locally deployed embedding model (e.g., BGE,
E5, or Sentence Transformers) rather than external APIs.

##

### Q23. Describe a real-world end-to-end RAG system architecture for an enterprise Q&A chatbot

▸ Data Ingestion Layer: Scheduled pipelines ingest documents from SharePoint,
Confluence, S3 buckets. Chunked, embedded, and stored in vector DB. Change
detection to re-index updated documents.

▸ Vector Database: Pinecone or Weaviate for production. Metadata (document title,
date, department, access level) stored alongside vectors for filtered retrieval.

▸ Query Processing: User query → language detection → query expansion
(LLM-powered rewrite) → embedding generation → vector search → re-ranking → top-5
chunk selection.

▸ LLM Generation: RAG prompt template with retrieved context → LLM (GPT-4 or
Claude) → response with citations.

▸ Safety Layer: Input safety classifier (detect harmful/off-topic queries) + output PII filter
before displaying to user.

▸ Observability: LangSmith or custom logging for query traces, latency metrics, retrieval
quality monitoring, and hallucination detection.

##

## Q24. What are Large Vision Models (LVMs) and how do they relate to LLMs?

Large Vision Models (LVMs) are AI systems trained on massive image datasets capable
of understanding, interpreting, and generating visual information. They are the visual
counterpart of LLMs — just as LLMs achieve general-purpose language intelligence,
LVMs aim for general-purpose visual intelligence.

The relationship: Modern LVMs are heavily inspired by LLM architecture. Just as
transformers revolutionized NLP, the self-attention mechanism from transformers was
adapted for vision — creating Vision Transformers (ViTs). Today's most powerful AI
systems (like GPT-4V, Claude Vision, Gemini) combine LLMs with vision models to
create multimodal systems that understand both text and images.

**Alternate Answer --->**  

Large Vision Models (LVMs) are AI models designed to understand and process visual information, such as images and videos.

In simple words:

LLM (Large Language Model) :Understands and generates text.
LVM (Large Vision Model) :Understands visual information, such as images and videos.
VLM (Vision-Language Model) :Combines vision and language capabilities to understand images and answer questions about them.
How they relate to LLMs:

LVMs are the visual equivalent of LLMs — just as LLMs handle language, LVMs handle images
Both use similar architecture based on transformers and self-attention mechanisms
Modern AI systems combine both LLMs and LVMs together to create multimodal models (like GPT-4V, Claude Vision, and Gemini) that can process both text and images

**Hinglish Answer --->**  

##

### Q25. What are CNNs and why did Vision Transformers (ViTs) replace them for large-scale vision tasks?

▸ CNNs (Convolutional Neural Networks): The dominant computer vision architecture
before transformers. They scan images piece by piece using convolutional filters to
detect patterns — edges, colors, shapes. Excellent for local pattern recognition.
Why ViTs replaced CNNs at scale:

▸ Local Focus Limitation: CNNs capture nearby pixel relationships through small
kernels but miss long-range dependencies in the image (e.g., relating an object in one
corner to context in another).

▸ Task-Specific Training: CNNs typically need to be retrained for each new vision task
(classification, segmentation, detection). ViTs generalize better across tasks with minimal
fine-tuning.

▸ Scaling: ViTs scale better with more data and parameters — following the same
'bigger model + more data = better performance' law that has driven LLM progress.

##

### Q26. Explain the step-by-step architecture of a Vision Transformer (ViT)

▸ Step 1 — Image Patching: The input image (e.g., 224x224 pixels) is divided into
equal-sized patches (e.g., 16x16 pixels). A 224x224 image with 16x16 patches gives
196 patches. Each patch is flattened into a 1D vector.

▸ Step 2 — Patch Embedding: Each flattened patch is projected through a learnable
linear layer into a fixed-length embedding vector — similar to how words are embedded
in NLP transformers. These are 'visual words.'

▸ Step 3 — Positional Embeddings: Learnable positional embeddings are added to
each patch embedding so the model knows where each patch is located in the original
image.

▸ Step 4 — Transformer Encoder: All patch embeddings are arranged in a sequence
and fed into a stack of Transformer Encoder layers. Multi-Head Self-Attention allows
each patch to attend to all other patches, capturing global image context.

▸ Step 5 — CLS Token & MLP Head: A special classification token (CLS) is prepended
to the sequence. After transformer processing, the CLS token's output is passed through
an MLP (classification head) to produce the final prediction.

##

### Q27. What is CLIP and why is it a foundational model in modern multimodal AI?

CLIP (Contrastive Language-Image Pre-training) is a foundational model developed by
OpenAI that learns to align images and text in a shared embedding space. It is trained
on 400 million image-text pairs from the internet using contrastive learning — the model
learns that an image of a dog and the text 'a photo of a dog' should have similar vector
representations.

Why it's foundational:

▸ Zero-shot Classification: CLIP can classify images into categories it has never been
explicitly trained on, just by comparing image embeddings to text description
embeddings.

▸ Bridge between Vision and Language: CLIP's text encoder is used in Stable Diffusion
as the component that understands what text prompts mean for image generation.

▸ Universal Visual Feature Extractor: CLIP features are used as a backbone in many
downstream vision models and multimodal systems.

##

### Q28. Name and explain 4 major Large Vision Models and their specific capabilities

▸ CLIP (OpenAI): Aligns images and text for zero-shot classification and multimodal
search. Powers Stable Diffusion's text understanding.

▸ SAM — Segment Anything Model (Meta AI): Zero-shot image segmentation. Can
segment any object in any image with a click, box, or text prompt — without task-specific
training.

▸ GPT-4V / GPT-4o (OpenAI): Multimodal reasoning — takes images and text as
combined input, enabling tasks like document understanding, chart reading, visual Q&A,
and image description.

▸ DINOv2 (Meta AI): Self-supervised visual feature learning without labeled data.
Produces high-quality visual representations useful for downstream tasks like
classification and segmentation.

##

### Q29. What is the self-attention mechanism in ViTs, and how does it enable better image understanding than CNNs?

Multi-Head Self-Attention in ViTs allows every patch in an image to attend to (compute
relationships with) every other patch simultaneously. This is fundamentally different from
CNNs where each convolutional filter only sees a local neighborhood of pixels.

Why this matters for image understanding:

▸ Global Context: A ViT processing a photo of a person can relate the face patch to the
clothing patch to the background patch — understanding the full scene holistically.

▸ Long-Range Dependencies: CNNs would need many stacked layers to 'see' across
the full image; ViTs do it in a single attention operation.

▸ Flexible Attention Patterns: Different attention heads learn different relationships —
one head might focus on texture, another on edges, another on object co-occurrences.

##

### Q30. How are Large Vision Models being applied in industry today? Give 3 concrete examples

▸ Medical Imaging (Healthcare): LVMs analyze radiology scans, pathology slides, and
fundus images to assist in early disease detection. Models trained on millions of medical
images can identify anomalies that may be missed by human radiologists during
high-volume screenings.

▸ Quality Control (Manufacturing): LVMs deployed on factory production lines
automatically inspect products for defects — scratches, misalignments, cracks — at
speeds and accuracies unachievable by human inspection.

▸ Document Intelligence (Enterprise): LVMs like Florence-2 and GPT-4V extract
structured information from unstructured document images — invoices, ID cards,
contracts — enabling automated document processing workflows.

## 

### Q31. What is the difference between image classification, object detection, and image segmentation?

▸ Image Classification: Assigns a single label to an entire image. Output: 'This image
contains a cat.' Use case: content moderation, product categorization.

▸ Object Detection: Identifies and localizes multiple objects in an image by drawing
bounding boxes. Output: 'Cat at coordinates (x1,y1,x2,y2), Dog at (x3,y3,x4,y4).' Use
case: autonomous vehicles, security surveillance.

▸ Image Segmentation: Assigns a class label to every individual pixel in the image.
Output: A mask where each pixel is colored by its category (person, road, sky, car). Use
case: medical imaging, AR/VR, autonomous driving (pixel-precise scene understanding).
