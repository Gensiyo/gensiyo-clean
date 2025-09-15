// src/pages/_document.tsx
import Document, {
  Html, Head, Main, NextScript,
  DocumentContext, DocumentInitialProps
} from 'next/document';

class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext): Promise<DocumentInitialProps> {
    // 关键：调用 next/document 提供的 Document.getInitialProps
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    return (
      <Html lang="en">
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;

