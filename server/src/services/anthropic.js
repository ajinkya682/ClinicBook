import { Anthropic } from '@anthropic-ai/sdk';
import config from '../config/config.js';

const apiKey = config.anthropic.apiKey;
let anthropicClient = null;
let isAnthropicConfigured = false;

if (apiKey && apiKey !== 'sk-ant-api03-yourkeyhere') {
  try {
    anthropicClient = new Anthropic({
      apiKey: apiKey,
    });
    isAnthropicConfigured = true;
    console.log('[ANTHROPIC] Claude AI Client initialized successfully.');
  } catch (error) {
    console.error('[ANTHROPIC ERROR] Initialization fault occurred:', error.message);
  }
} else {
  console.warn('[ANTHROPIC WARNING] API Key is not configured. Running in sandbox mock developer mode.');
}

// Target model specified by architecture
const CLAUDE_MODEL = 'claude-3-5-sonnet-20241022'; // Latest production Sonnet model

/**
 * Sends a system prompt and conversation messages array to Claude.
 * @param {String} systemPrompt Context instruction for Claude's behaviors.
 * @param {Array} messages Conversation chat logs.
 * @returns {Promise<String>} Combined string response.
 */
const callClaude = async (systemPrompt, messages) => {
  if (!isAnthropicConfigured) {
    console.log('[ANTHROPIC DEV-SANDBOX] [TEXT INQUIRY] Claude query intercepted:\nSystem:', systemPrompt, '\nMessages:', JSON.stringify(messages, null, 2));
    return `[Mock AI Response] ClinicBook Clinical Assistant Triage Mode: We simulated an analysis of the symptom description. Based on standard diagnostic guidelines, the clinical triage category is rated as Low to Medium. We highly recommend consulting a General Physician for further evaluation.`;
  }

  try {
    const response = await anthropicClient.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2000,
      system: systemPrompt,
      messages: messages,
    });
    return response.content[0].text;
  } catch (error) {
    console.error('[ANTHROPIC ERROR] callClaude failed:', error.message);
    throw error;
  }
};

/**
 * Streams a system prompt and conversation messages array via SSE.
 * @param {String} systemPrompt Context instruction.
 * @param {Array} messages Conversation history logs.
 * @param {Object} res Express response object.
 */
const streamClaude = async (systemPrompt, messages, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  if (!isAnthropicConfigured) {
    console.log('[ANTHROPIC DEV-SANDBOX] [STREAM INQUIRY] Claude stream query intercepted.');
    const mockOutput = "This is a simulated real-time diagnostic stream from ClinicBook's medical brain. We recommend consulting a dermatologist if you observe chronic skin irritation. Please note: This advice is educational only.";
    
    // Simulate streaming chunks
    const chunks = mockOutput.split(' ');
    for (const chunk of chunks) {
      res.write(`data: ${JSON.stringify({ text: chunk + ' ' })}\n\n`);
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    res.write('data: [DONE]\n\n');
    res.end();
    return;
  }

  try {
    const stream = await anthropicClient.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2000,
      system: systemPrompt,
      messages: messages,
      stream: true,
    });

    for await (const messageStreamEvent of stream) {
      if (messageStreamEvent.type === 'content_block_delta') {
        res.write(`data: ${JSON.stringify({ text: messageStreamEvent.delta.text })}\n\n`);
      }
    }
    
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    console.error('[ANTHROPIC ERROR] streamClaude stream fail:', error.message);
    res.write(`data: ${JSON.stringify({ error: 'AI Streaming failed' })}\n\n`);
    res.end();
  }
};

/**
 * Decodes medical prescriptions or charts using Claude's visual capability.
 * @param {String} imageBase64 The base64 raw string data of the image.
 * @param {String} mimeType The mime identifier (e.g. image/jpeg, image/png).
 * @param {String} prompt Question directives (e.g. "Extract drug names and schedule instructions").
 * @returns {Promise<String>} Claude's text extraction report.
 */
const callClaudeVision = async (imageBase64, mimeType = 'image/jpeg', prompt = 'Please extract all details from this clinical prescription chart.') => {
  if (!isAnthropicConfigured) {
    console.log('[ANTHROPIC DEV-SANDBOX] [VISION OCR] Claude vision request received.');
    return `[Mock Vision Response] Prescription Extracted Data:
1. Paracetamol 500mg - 1 tablet three times a day (after food) - Duration: 5 days
2. Amoxicillin 250mg - 1 capsule twice a day (before food) - Duration: 7 days
Precautionary Warning: Do not consume alcohol while taking Amoxicillin. Seek immediate clinical guidance if an allergic skin rash develops.`;
  }

  try {
    const response = await anthropicClient.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mimeType,
                data: imageBase64,
              },
            },
            {
              type: 'text',
              text: prompt,
            },
          ],
        },
      ],
    });
    return response.content[0].text;
  } catch (error) {
    console.error('[ANTHROPIC ERROR] callClaudeVision execution fail:', error.message);
    throw error;
  }
};

export {
  anthropicClient as client,
  callClaude,
  streamClaude,
  callClaudeVision,
};
export default {
  client: anthropicClient,
  callClaude,
  streamClaude,
  callClaudeVision,
};
