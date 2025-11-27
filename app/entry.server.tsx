import {
  RemixServer,
  type ServerBuild,
} from "react-router";
import { renderToReadableStream } from "react-dom/server";

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: ServerBuild
) {
  return renderToReadableStream(
    <RemixServer
      context={remixContext}
      url={request.url}
    />,
    {
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    }
  );
}
