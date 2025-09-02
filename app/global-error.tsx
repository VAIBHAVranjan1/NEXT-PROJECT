"use client";

import NextError from "next/error";

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  console.error(error); // log to console (optional)

  return (
    <html>
      <body>
        <NextError statusCode={500} title="Something went wrong" />
      </body>
    </html>
  );
}
