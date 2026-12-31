// Salesforce Setup → Embedded Service Deployments → Pranay AI Chat (Web v1).
const site =
  'https://pranaysharma-dev-ed.develop.my.site.com/ESWPranayAIChat1798631700479';
const scrt2URL = 'https://pranaysharma-dev-ed.develop.my.salesforce-scrt.com';
declare global {
  interface Window {
    embeddedservice_bootstrap?: {
      settings: { language: string; hideChatButtonOnLoad: boolean };
      init: (
        org: string,
        deployment: string,
        site: string,
        options: { scrt2URL: string }
      ) => void;
      utilAPI?: { launchChat: () => Promise<void> };
    };
  }
}

let initialization: Promise<void> | undefined;
export function initializeChat() {
  if (initialization) return initialization;
  initialization = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener('onEmbeddedMessagingReady', ready);
      window.removeEventListener('onEmbeddedMessagingInitError', fail);
    }
    function ready() {
      cleanup();
      resolve();
    }
    function fail() {
      cleanup();
      if (!window.embeddedservice_bootstrap) {
        script.remove();
        initialization = undefined;
      }
      reject(new Error('Chat initialization failed'));
    }
    const timer = window.setTimeout(fail, 15000);
    window.addEventListener('onEmbeddedMessagingReady', ready);
    window.addEventListener('onEmbeddedMessagingInitError', fail);
    script.src = site + '/assets/js/bootstrap.min.js';
    script.onerror = fail;
    script.onload = () => {
      try {
        const client = window.embeddedservice_bootstrap;
        if (!client) return fail();
        client.settings.language = 'en_US';
        client.settings.hideChatButtonOnLoad = true;
        client.init('00DgL00000ngeG9', 'Pranay_AI_Chat', site, { scrt2URL });
      } catch {
        fail();
      }
    };
    document.head.appendChild(script);
  });
  return initialization;
}
