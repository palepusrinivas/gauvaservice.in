declare global {
  namespace JSX {
    // Permissive fallback to ensure JSX elements are recognized by tooling.
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

