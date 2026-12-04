
export const SAGEION_DEMO_APPS = {
  demo1: {
    SAGEION_APP_NAME: "demo_1",
    SAGEION_APP_ID: "APP-mwz938v1-i881f7",
    SAGEION_API_KEY: "c2FnZWlvbi1kZW1vX19TRVBSQVRPUl9fZGVtb18x",
    SAGEION_REGION: "US",
    // API_BASE_URL: "https://squeeze-ankle-stalemate.ngrok-free.dev/api",
    API_BASE_URL: "https://booking-backend-1-qgrd.onrender.com/api",
    API_BASE_full_URL: "https://booking-backend-1-qgrd.onrender.com",
    // API_BASE_full_URL: "https://squeeze-ankle-stalemate.ngrok-free.dev",
  }
};


// Convenience: is there a Sageion app configured for this demo id?
export function hasSageionApp(demoId) {
  return Boolean(SAGEION_DEMO_APPS[demoId]);
}

// Convenience: safe getter, returns null for unknown ids.
export function getSageionApp(demoId) {
  return SAGEION_DEMO_APPS[demoId] || null;
}
