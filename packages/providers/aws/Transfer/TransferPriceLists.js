// The prices of AWS that scripts/fetchPrices.js writes in TransferPrices.json
import { get, pipe, split } from "riocuru";

export default [
  {
    offer: "AWSTransfer",
    words: /ProtocolHours/,
    rules: [
      // "SFTP:S3", and "AS2-HTTP:S3" for AS2
      {
        usage: /^ProtocolHours$/,
        toPath: pipe(
          get("operation"),
          split(/-HTTP:|:/),
          ([protocol, domain]) => ["hour", protocol, domain]
        ),
      },
    ],
  },
];
