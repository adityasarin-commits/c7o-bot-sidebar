(function (window) {
  window.C7O_BOT_CONFIG = {
    buildId: 'production-stewartgolf-1.0.8',
    controls: {
      reviewButtonLabel: 'Review ticket',
      clearButtonLabel: 'Clear chat',
      reviewPrompt: 'Please recommend next steps using the ticket context.'
    },
    widget: {
      name: 'Stewart Golf Expert Assist',
      serviceUrl: 'bot.crescendo.ai',
      orgId: 'stewartgolf',
      botId: 'uecn54vigk',
      alwaysOpen: true,
      suppressStartupForm: true,
      logoUrl: 'https://storage.googleapis.com/c7o-yagi5wlved-cdn/stewartgolf/logos/93yhkg3nam_SG_BLACK-LOGO-01-1024x474.png'
    },
    assets: {
      primary: {
        stylesheetUrl: 'https://cdn.crescendo.ai/bot-widget/latest/enegelaibot.css',
        scriptUrl: 'https://cdn.crescendo.ai/bot-widget/latest/enegelaibot.umd.js'
      },
      fallback: {
        stylesheetUrl: 'https://unpkg.com/@enegelai/bot-widget/dist/enegelaibot.css',
        scriptUrl: 'https://unpkg.com/@enegelai/bot-widget/dist/enegelaibot.umd.js'
      }
    },
    theme: {
      '--enegelai-bot-width': 'calc(100vw - 25px)',
      '--enegelai-bot-max-height': '100vh',
      '--enegelai-bot-height-top-margin': '0px',
      '--enegelai-bot-height-top-margin-sm': '0px',
      '--enegelai-bot-header-background': 'rgba(191, 33, 33, 0.50)',
      '--enegelai-bot-header-color': 'rgba(255, 255, 255, 1.00)',
      '--enegelai-bot-message-user-background': 'rgba(250, 250, 250, 1.00)',
      '--enegelai-bot-message-user-color': 'rgba(0, 0, 0, 1.00)',
      '--enegelai-bot-message-bot-background': 'rgba(250, 250, 250, 1.00)',
      '--enegelai-bot-message-bot-color': 'rgba(0, 0, 0, 1.00)',
      '--enegelai-bot-anchor-background': 'rgba(191, 33, 33, 1.00)',
      '--enegelai-bot-anchor-border-color': 'rgba(191, 33, 33, 1.00)',
      '--enegelai-bot-form-submit-background': 'rgba(191, 33, 33, 1.00)',
      '--enegelai-bot-form-submit-border': 'rgba(191, 33, 33, 1.00)',
      '--enegelai-bot-popup-min-height': '100px'
    }
  };
})(window);
