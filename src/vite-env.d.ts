/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly CANDIDATE_API_BASE_URL: string;
  readonly CANDIDATE_API_KEY: string;
  readonly CANDIDATE_API_TIMEOUT: string;
  readonly CANDIDATE_ENABLE_MOCK_API: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.png' {
  const value: string;
  export default value;
}

declare module '*.jpg' {
  const value: string;
  export default value;
}

declare module '*.jpeg' {
  const value: string;
  export default value;
}

declare module '*.svg' {
  const value: string;
  export default value;
}
