// The prices of AWS that scripts/fetchPrices.js writes in ACMPCAPrices.json
import { get, pipe } from "riocuru";

// The usage of the price list => UsageMode
const MODES = {
  PaidPrivateCA: "GENERAL_PURPOSE",
  ShortLivedCertificatePrivateCA: "SHORT_LIVED_CERTIFICATE",
};

export default [
  {
    offer: "AWSCertificateManager",
    words: /PrivateCA/,
    rules: [
      {
        usage: /^(Paid|ShortLivedCertificate)PrivateCA$/,
        toPath: ({ usage }) => [
          "month",
          "CertificateAuthority",
          pipe(MODES, get([usage])),
        ],
      },
    ],
  },
];
