const fs = require('fs');
const path = require('path');

const logFilePath = 'C:\\Users\\ATM\\.gemini\\antigravity-ide\\brain\\7f2ca6ff-663c-4982-ae19-b89a6e64e5a5\\.system_generated\\logs\\transcript.jsonl';
const outputFilePath = path.join(__dirname, 'extracted_prompt.txt');

try {
  const line = fs.readFileSync(logFilePath, 'utf8').split('\n')[0];
  const data = JSON.parse(line);
  fs.writeFileSync(outputFilePath, data.content, 'utf8');
  console.log('Successfully wrote content to', outputFilePath);
} catch (e) {
  console.error('Error extracting:', e);
}
