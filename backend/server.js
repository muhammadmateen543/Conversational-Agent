const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Placeholder for AI model response
function getModelResponse(input) {
  // Replace this with actual model integration
  // For now, return a sample response with markdown examples
  const responses = [
    `Hello! I'm Slate, and I received your message: "${input}".

Here's a code example in JavaScript:

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));
\`\`\`

You can copy this code using the copy button above.`,

    `Thanks for your input: "${input}". I'm Slate, your AI assistant.

Here's some **bold text** and *italic text*.

## Lists
- Item 1
- Item 2
- Item 3

## Code Block
\`\`\`python
def hello_world():
    print("Hello, World!")

hello_world()
\`\`\``,

    `I'm Slate, and I see you said: "${input}"

This is a test response with:
- Markdown formatting
- Code syntax highlighting
- Copy functionality for code blocks
- Voice output capability

Try uploading a file or using voice input!`
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const response = getModelResponse(message);
  res.json({ response });
});

// File upload configuration
const upload = multer({ storage: multer.memoryStorage() });

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  // Convert file buffer to text (assuming text file)
  const fileContent = req.file.buffer.toString('utf-8');
  res.json({ content: fileContent });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});