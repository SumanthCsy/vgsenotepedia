declare module 'html-pdf-node' {
  interface Options {
    format?: string;
    printBackground?: boolean;
    width?: string;
    height?: string;
    margin?: {
      top?: string;
      bottom?: string;
      left?: string;
      right?: string;
    };
  }

  interface File {
    url?: string;
    content?: string;
    path?: string;
  }

  function generatePdf(file: File, options?: Options): Promise<Buffer>;

  export default {
    generatePdf
  };
}