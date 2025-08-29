import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { sendMessage, clearChat } from '../features/chat';

const providers = [
  { label: 'Default', value: '' },
  { label: 'Ollama', value: 'ollama' },
  { label: 'OpenRouter', value: 'openrouter' },
  { label: 'Gemini', value: 'gemini' },
];

export default function ChatBox() {
  const [input, setInput] = useState('');
  const [provider, setProvider] = useState('');
  const dispatch = useDispatch();
  const { history, loading, error } = useSelector((state) => state.chat);

  const handleSend = () => {
    if (input.trim()) {
      dispatch(sendMessage({ message: input, provider }));
      setInput('');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>AI Chat</h2>
      <select value={provider} onChange={e => setProvider(e.target.value)}>
        {providers.map(p => (
          <option key={p.value} value={p.value}>{p.label}</option>
        ))}
      </select>
      <div style={{ border: '1px solid #ccc', minHeight: 200, margin: '10px 0', padding: 10 }}>
        {history.map((msg, idx) => (
          <div key={idx} style={{ textAlign: msg.role === 'user' ? 'right' : 'left' }}>
            <b>{msg.role === 'user' ? 'You' : 'AI'}:</b> {msg.message}
          </div>
        ))}
        {loading && <div>Loading...</div>}
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </div>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Type your message..."
        style={{ width: '70%' }}
      />
      <button onClick={handleSend} disabled={loading} style={{ width: '25%', marginLeft: 5 }}>
        Send
      </button>
      <button onClick={() => dispatch(clearChat())} style={{ marginTop: 10 }}>
        Clear Chat
      </button>
    </div>
  );
}
