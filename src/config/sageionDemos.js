
export const SAGEION_DEMO_APPS = {
  demo1: {
    SAGEION_APP_NAME: "restaurant-assistant",
    SAGEION_APP_ID: "APP-my3f8ktk-mb75ef",
    SAGEION_API_KEY: "VEVOLThNM0QyX19TRVBSQVRPUl9fQVBQLW15M2Y4a3RrLW1iNzVlZg==",
    SAGEION_REGION: "US",
    // API_BASE_URL: "https://squeeze-ankle-stalemate.ngrok-free.dev/api",
    API_BASE_URL: "http://122.160.157.99:3001/api",
    API_BASE_full_URL: "http://122.160.157.99:3001",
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
