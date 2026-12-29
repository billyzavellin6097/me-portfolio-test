/**
 * Portfolio Application Entrypoint
 * Modular Zero-Build ES Module Bootstrap
 */

import { SITE_CONFIG } from './data/config.js';
import { I18N } from './data/i18n.js';
import { PROFILE_DATA } from './data/profile.js';
import { FEATURED_PROJECTS, SUPPORTING_PROJECTS, CAD_MODELS } from './data/projects.js';
import { initCadViewer } from './modules/cad-viewer.js';
import { initCommandPalette } from './modules/command-palette.js';
import { initPortfolioUI } from './modules/ui-controller.js';

function bootstrap() {
  initPortfolioUI({
    SITE_CONFIG,
    I18N,
    PROFILE_DATA,
    FEATURED_PROJECTS,
    SUPPORTING_PROJECTS,
    CAD_MODELS,
    initCadViewer,
    initCommandPalette,
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
