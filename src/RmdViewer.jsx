import React, { useState } from 'react';

export default function RmdViewer() {
  const [raw, setRaw] = useState('');
  const [filename, setFilename] = useState('');

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFilename(file.name);
    const reader = new FileReader();
    reader.onload = () => setRaw(String(reader.result).replace(/\r\n/g, '\n'));
    reader.readAsText(file);
  }

  // split lines to add line numbers
  const lines = raw.split('\n');

  return (
    <div style={{ padding: 1, fontFamily: 'monospace', backgroundColor: '#ffffff', height: '95vh', overflow: 'auto' }}>
      <div style={{ marginBottom: 10 }}>
        <input type="file" accept=".Rmd,.rmd,.md,.R,.r,.txt" onChange={handleFile} />
        <span style={{ marginLeft: 10 }}>{filename}</span>
      </div>
<pre style={{ backgroundColor: '#ffffff', padding: 0, margin: 0 }}>
  {lines.map((line, idx) => (
    <div
      key={idx}
      style={{
        display: 'flex',
        alignItems: 'flex-start', // align multi-line content at top
      }}
    >
      {/* Line number column */}
      <span
        style={{
          color: '#999',
          width: 40,
          display: 'inline-block',
          backgroundColor: '#f0f0f0',
          textAlign: 'right',
          paddingRight: 10,
          userSelect: 'none',
          flexShrink: 0,
        }}
      >
        {idx + 1}
      </span>
      {/* Line content */}
      <span
        style={{
          whiteSpace: 'pre-wrap',      // wrap long lines
          wordWrap: 'break-word',      // break words if too long
          flex: 1,
          marginLeft: 5,  // small gap between line numbers and code
        }}
      >
        {line}
      </span>
    </div>
  ))}
</pre>

    </div>
  );
}

