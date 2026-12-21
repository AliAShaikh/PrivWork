// ====================================================================
// SECTION 1: CORE HEIGHT CALCULATION AND UTILITIES
// ====================================================================

/**
 * Find the grid content element by Mendix grid name.
 * @param {string} gridName - Mendix widget class name (e.g., 'mx-name-dataGrid25')
 * @returns {HTMLElement|null}
 */
function getGridContentByName(gridName) {
    const gridRoot = document.querySelector('.' + gridName);
    if (!gridRoot) return null;
    // The scrollable content area always has this specific class
    return gridRoot.querySelector('.widget-datagrid-content');
  }
  
  /**
   * Calculates and applies the height to the grid content element, ensuring it 
   * fills the remaining viewport space below the grid's top edge.
   * * This calculation is highly resilient by relying on the stable grid root 
   * position, subtracting the header/toolbar height dynamically.
   * * @param {HTMLElement} contentEl - The scrollable '.widget-datagrid-content' element.
   * @param {number} extraOffset - Pixels to subtract for page padding, footers, etc. (default: 0).
   */
  function applyGridHeight(contentEl, extraOffset = 0) {
    if (!contentEl) return;
  
    // Find the stable container for reliable viewport position measurement
    const gridRoot = contentEl.parentElement;
    if (!gridRoot) return;
  
    // 1. Get Viewport Dimensions
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
  
    // 2. Measure Positions (relative to viewport)
    // Use the Root's top for the stable page position
    const rootRectTop = gridRoot.getBoundingClientRect().top;
    // Use the Content's top to calculate the header height (internal offset)
    const contentRectTop = contentEl.getBoundingClientRect().top;
  
    // 3. Calculate Internal Header/Toolbar Height
    const internalOffset = contentRectTop - rootRectTop;
  
    // 4. Calculate Target Height
    // Target H = Viewport H - Root Position - Header/Toolbar Height - Extra Offset
    const targetH = Math.max(
      0, 
      viewportH - rootRectTop - internalOffset - extraOffset
    );
  
    // 5. Apply Height (Write once)
    contentEl.style.height = targetH + 'px';
  }
  
  
  // ====================================================================
  // SECTION 2: INITIALIZATION AND OBSERVER SETUP
  // ====================================================================
  
  /**
   * Initializes height handling for a Mendix DataGrid2.
   * Sets up polling, debounced resize handling, and change observers.
   * @param {string} gridName - Mendix widget class name (e.g., 'mx-name-dataGrid25').
   * @param {number} extraOffset - Pixels to subtract.
   * @param {number} maxTopGuard - Maximum allowed content top position (guardrail against timing issues).
   */
  function initGridAutoHeight(gridName, extraOffset = 0, maxTopGuard = 500) {
    let contentEl = getGridContentByName(gridName);
    
    // Uses requestAnimationFrame (rAF) for efficient, non-timer polling
    const tryInit = () => {
      contentEl = getGridContentByName(gridName);
      
      let isReadyToInitialize = false;
      
      if (contentEl) {
          // --- GUARDRAIL CHECK ---
          const currentTop = contentEl.getBoundingClientRect().top;
          if (currentTop < maxTopGuard) {
              isReadyToInitialize = true;
          } else {
              // Keep polling if the element's position is still abnormally large
              console.log(`Waiting for ${gridName} layout stability. Current top: ${currentTop}px (Max: ${maxTopGuard}px)`);
          }
      }
  
      if (contentEl && isReadyToInitialize) {
        
        // 1. Initial Apply: Use a small deferral (setTimeout) to let Mendix finish layout
        setTimeout(() => {
          applyGridHeight(contentEl, extraOffset);
        }, 500); // Wait 500ms before first calculation
  
        // 2. Window Resize Handler (Debounced with rAF)
        let resizeRafId = null;
        const onResize = () => {
          if (resizeRafId) return;
          resizeRafId = requestAnimationFrame(() => {
            applyGridHeight(contentEl, extraOffset);
            resizeRafId = null;
          });
        };
        window.addEventListener('resize', onResize, { passive: true });
  
        // 3. ResizeObserver (Detects internal grid changes: filters, toolbars, etc.)
        if (window.ResizeObserver) {
          const ro = new ResizeObserver(() => applyGridHeight(contentEl, extraOffset));
          ro.observe(contentEl);
          // Observe parent/root to catch layout shifts outside the content area
          const parent = contentEl.parentElement;
          if (parent) ro.observe(parent);
        }
  
        // 4. MutationObserver (Detects Mendix re-rendering/replacing the grid)
        const mo = new MutationObserver(() => {
          const newEl = getGridContentByName(gridName);
          if (newEl && newEl !== contentEl) {
            contentEl = newEl; // Update the reference if the element was replaced
          }
          applyGridHeight(contentEl, extraOffset);
        });
        const gridRoot = document.querySelector('.' + gridName);
        if (gridRoot) mo.observe(gridRoot, { childList: true, subtree: true });
  
        console.log(`✅ ${gridName} auto-height initialized.`);
        
      } else {
        // Keep trying next animation frame until ready
        requestAnimationFrame(tryInit);
      }
    };
    tryInit(); // Start the polling
  }
  
  
  // ====================================================================
  // SECTION 3: MENDIX-SAFE STARTUP LOGIC
  // ====================================================================
  
  /**
   * Finds all DataGrid2 widgets on the page and initializes height handling.
   * @returns {string[]} Array of Mendix widget class names (e.g., ['mx-name-dataGrid25'])
   */
  function findAllGridNames() {
      // Find all elements whose class starts with 'mx-name-dataGrid2'
      const elements = document.querySelectorAll('[class^="mx-name-dataGrid2"]');
      
      // Map the elements to their specific mx-name class string
      const gridNames = Array.from(elements)
          .map(el => Array.from(el.classList).find(cls => cls.startsWith('mx-name-dataGrid2')))
          .filter(name => name); // Filter out any potential nulls
  
      return gridNames;
  }
  
  (function start() {
      // Standard function to run after document/Mendix is ready
      const onReady = () => {
          const gridNames = findAllGridNames();
          console.log('Detected Mendix Grids:', gridNames);
  
          // --- Configuration ---
          const DEFAULT_EXTRA_OFFSET = 10; // Padding/Footer space to leave at the bottom
          const MAX_TOP_GUARD = 400;      // Wait until the grid starts < 400px from viewport top
  
          // Initialize all detected grids
          gridNames.forEach(name => {
              initGridAutoHeight(name, DEFAULT_EXTRA_OFFSET, MAX_TOP_GUARD);
          });
      };
  
      // Mendix Integration: Use mx.addOnLoad for best results
      if (window.mx && typeof window.mx.addOnLoad === 'function') {
          window.mx.addOnLoad(onReady);
      } 
      // Fallback for standard web environment
      else if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', onReady);
      } else {
          onReady();
      }
  })();