const completionSpec: Fig.Spec = {
  name: "sagemaker-gateway-runtime",
  description:
    "Use the Amazon SageMaker Gateway Runtime API to run inference through a Global Inference Gateway. A Global Inference Gateway routes each request to an inference gateway that serves the model named in the request. The request body is an OpenAI-compatible JSON object, sent with Content-Type: application/json, and the model is selected by the model key in that body. The content of the body is passed to the model server unchanged, except for the stream flag, which each operation sets. Requests are signed with Signature Version 4 under the sagemaker signing name. IAM actions are in the sagemaker namespace, for example sagemaker:InvokeGlobalInferenceGateway. The default regional endpoint is gateway-runtime.sagemaker.{region}.amazonaws.com",
  subcommands: [
    {
      name: "invoke-global-inference-gateway",
      description:
        "Buffered (non-streaming) inference. Returns the full OpenAI completion body. Errors carry their origin in the Message prefix. Every typed error's text is in the Message member (JSON key Message), and starts with one of these prefixes:  Global Inference Gateway: -- the gateway rejected or failed the request itself: validation, authorization, throttling, routing (the gateway or model was not found, or no capacity is available), a gateway limit or time limit, or failing to reach the inference gateway (Global Inference Gateway: could not reach the inference gateway: <reason>, or Global Inference Gateway: timed out waiting for the inference gateway). This includes the 400 for an invalid request and the 413 for a request body that is too large. inference gateway: -- the inference gateway serving the model returned an error status. The message gives that status code and up to 256 bytes of its error message, for example inference gateway: 503 <message>. A BadGatewayException can instead read inference gateway: response ended unexpectedly, with no status, when the inference gateway's connection failed while it was sending the response. inference gateway (<component>): -- the same, when the inference gateway reports which of its components produced the error, for example inference gateway (model server): 502 <message>. The component is one of:  config -- the inference gateway's configuration and proxy layer. scheduler -- the inference gateway's request scheduler. model selector -- the inference gateway's model selector. model server -- the model server.    Every error status the inference gateway returns is a typed error, chosen by that status:  400 and any other 4xx not listed here -- a 400 validation error. 401 and 403 -- AccessDeniedException (403). 404 -- ResourceNotFoundException. 408 -- GatewayTimeoutException (504). 429 -- ThrottlingException, with the Retry-After header. 502, and 500, 503 or any other 5xx not listed here -- BadGatewayException (502). A 500 or 503 from the inference gateway comes after the request was dispatched, so it is not modeled as retryable, and the gateway may already have tried another inference gateway. Standard SDK retry modes may still retry a 5xx status; set max attempts to 1 if a repeated inference is unacceptable. 504 -- GatewayTimeoutException",
      options: [
        {
          name: "--gateway-id",
          description:
            "The ID of the Global Inference Gateway to invoke. IAM policies refer to the gateway by its ARN, arn:<partition>:sagemaker:<region>:<account>:global-inference-gateway/<id>",
          args: {
            name: "string",
          },
        },
        {
          name: "--accept",
          description:
            "The MIME type you want for the response. It is passed to the model server",
          args: {
            name: "string",
          },
        },
        {
          name: "--content-type",
          description:
            "The MIME type of the request body. Pass application/json (parameters such as charset=utf-8 are allowed): the body is one OpenAI JSON object. The Global Inference Gateway rejects other content types with a 415 error",
          args: {
            name: "string",
          },
        },
        {
          name: "--customer-identity-token",
          description:
            "Per-caller customer identity token (a JWT), forwarded unchanged to the inference gateway, which validates it. The gateway does not use it to authorize the request. Include it in the SigV4 signed headers so it cannot be altered in transit. Redacted from logs, metrics and traces",
          args: {
            name: "string",
          },
        },
        {
          name: "--body",
          description:
            'The inference request body: one OpenAI JSON object, at most 10 MiB. Its content is passed to the model server unchanged, except that the request is always sent with "stream": false: this operation returns one JSON document, so a "stream": true in the body is overridden (use InvokeGlobalInferenceGatewayWithResponseStream to stream). A body that is not one JSON object, or that repeats the top-level model key with different values, is rejected with a 400 validation error. A body larger than 10 MiB is rejected with PayloadTooLargeException (413). The gateway reads only model and stream, and does not store the body',
          args: {
            name: "blob",
          },
        },
      ],
      args: {
        name: "outfile",
        description: "Filename where the content will be saved",
        template: "filepaths",
      },
    },
  ],
};

export default completionSpec;
