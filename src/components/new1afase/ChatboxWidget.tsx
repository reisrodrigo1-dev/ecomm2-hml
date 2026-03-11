'use client';

import { useEffect } from 'react';

const ChatboxWidget = () => {
  useEffect(() => {
    // Carrega o script do Chatvolt
    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = `
      import Chatbox from 'https://cdn.jsdelivr.net/npm/@chatvolt/embeds@latest/dist/chatbox/index.js';

      const widget = await Chatbox.initBubble({
        agentId: 'cmm18r7sb1l8ts5i77jkmdhhz',
      });
    `;
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return null;
};

export default ChatboxWidget;
