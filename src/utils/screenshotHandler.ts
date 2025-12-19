// Screenshot handler for Ordox editor
// Listens for screenshot requests from parent window and captures the current view

let isInitialized = false;

/**
 * Capture the current screen as a base64 image
 * Uses html2canvas for web platform
 */
async function captureScreenshot(width: number, height: number): Promise<string> {
  // Dynamically import html2canvas (only available on web)
  const html2canvas = (await import('html2canvas')).default;
  
  // Find the root element to capture
  const rootElement = document.getElementById('root') || document.body;
  
  const canvas = await html2canvas(rootElement, {
    width,
    height,
    useCORS: true,
    allowTaint: true,
    logging: false,
  });
  
  // Convert to base64 PNG
  return canvas.toDataURL('image/png');
}

/**
 * Initialize the screenshot handler
 * Listens for 'screenshot-request' messages from parent window
 */
export function initializeScreenshotHandler() {
  if (isInitialized) return;
  isInitialized = true;
  
  // Only initialize on web platform when in iframe
  if (typeof window === 'undefined' || window.parent === window) {
    return;
  }
  
  window.addEventListener('message', async (event) => {
    if (event.data?.type !== 'screenshot-request') return;
    
    const { requestId, width, height } = event.data;
    
    try {
      console.log(`[Screenshot] Capturing ${width}x${height}...`);
      const imageData = await captureScreenshot(width, height);
      
      window.parent.postMessage({
        type: 'screenshot-response',
        requestId,
        success: true,
        imageData,
        width,
        height,
      }, '*');
      
      console.log('[Screenshot] Capture complete');
    } catch (error: any) {
      console.error('[Screenshot] Capture failed:', error);
      
      window.parent.postMessage({
        type: 'screenshot-response',
        requestId,
        success: false,
        error: error.message || 'Screenshot capture failed',
      }, '*');
    }
  });
  
  console.log('[Screenshot] Handler initialized');
}

