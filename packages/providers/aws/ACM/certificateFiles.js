import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  all,
  append,
  assign,
  callProp,
  eq,
  filterOut,
  get,
  isEmpty,
  map,
  omit,
  pick,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";

// The files of an imported certificate, relative to the directory of the project:
// "pki/server.key", "pki/server.crt" and "pki/server.ca.crt"
const DIRECTORY = "pki/";

// "*.example.com" => "pki/_.example.com"
const toBaseName = pipe(
  get("DomainName"),
  callProp("replace", "*", "_"),
  prepend(DIRECTORY)
);

const toFiles = pipe(
  toBaseName,
  all({
    privateKeyFile: append(".key"),
    certificateFile: append(".crt"),
    certificateChainFile: append(".ca.crt"),
  })
);

// The properties of a certificate which was imported, a self-signed one having no chain
export const importedProperties = switchCase(
  pipe(get("CertificateChain"), isEmpty),
  pipe(toFiles, omit(["certificateChainFile"])),
  toFiles
);

const createParent = (file) => mkdir(path.dirname(file), { recursive: true });

// Keeps the file which is already there: it goes with the private key.
const writeNewFile = tryCatch(
  ({ file, content }) => writeFile(file, content, { flag: "wx" }),
  unless(eq(get("code"), "EEXIST"), (error) => Promise.reject(error))
);

const saveFile = pipe(tap(pipe(get("file"), createParent)), writeNewFile);

// The files are relative to the directory of the project.
export const resolveIn = (workingDirectory) => (file) =>
  path.resolve(workingDirectory, file);

// Writes the certificate and its chain. AWS never returns the private key.
export const saveCertificate = ({ workingDirectory }) =>
  pipe(
    all([
      all({
        file: pipe(toFiles, get("certificateFile")),
        content: get("Certificate"),
      }),
      all({
        file: pipe(toFiles, get("certificateChainFile")),
        content: get("CertificateChain"),
      }),
    ]),
    filterOut(pipe(get("content"), isEmpty)),
    map(assign({ file: pipe(get("file"), resolveIn(workingDirectory)) })),
    map(saveFile)
  );

const readUtf8 = (file) => readFile(file, "utf-8");

const readKey = tryCatch(readUtf8, (error, file) =>
  Promise.reject(
    Error(
      `cannot read the private key of the certificate, AWS never returns it: copy it to ${file}`,
      { cause: error }
    )
  )
);

// { privateKeyFile, certificateFile, certificateChainFile } => { PrivateKey, Certificate, CertificateChain }
export const readCertificate = ({ workingDirectory }) =>
  pipe(
    pick(["privateKeyFile", "certificateFile", "certificateChainFile"]),
    map(resolveIn(workingDirectory)),
    all({
      PrivateKey: pipe(get("privateKeyFile"), readKey),
      Certificate: pipe(get("certificateFile"), readUtf8),
      CertificateChain: pipe(
        get("certificateChainFile"),
        unless(isEmpty, readUtf8)
      ),
    }),
    filterOut(isEmpty)
  );
