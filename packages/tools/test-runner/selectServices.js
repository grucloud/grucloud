import {
  filter,
  filterOut,
  flatMap,
  get,
  isIn,
  map,
  match,
  or,
  pipe,
  switchCase,
  toLowerCase,
  uniq,
} from "riocuru";

// What core and the shared code of the AWS provider are tested with: short examples,
// with the links between the resources that most of the services use
const CORE_SERVICES = ["IAM", "S3", "SNS", "SQS"];

// The directories of the provider whose examples have another name
const EXAMPLES = {
  cloudwatchevents: ["CloudWatchEvent"],
  cognito: ["CognitoIdentity"],
  lexmodelsv2: ["Lex"],
  macie2: ["Macie"],
  organisations: ["Organisation"],
  rolesanywhere: ["RoleEverywhere"],
  schemas: ["Schema"],
};

const isIgnored = or(
  match(/\/(test|template|scripts|artifacts)\//),
  match(/\.md$/)
);

const isShared = or(
  match(/^packages\/core\//),
  match(/^packages\/providers\/aws\/[^/]+$/)
);

// "packages/providers/aws/DynamoDB/DynamoDBTable.js" => "dynamodb"
const toDirectory = pipe(
  match(/^packages\/providers\/aws\/([^/]+)\//),
  get("1", ""),
  toLowerCase
);

const findExampleNames = pipe(toDirectory, (name) => EXAMPLES[name] ?? [name]);

const toNames = switchCase(isShared, () => CORE_SERVICES, findExampleNames);

const toLowerNames = pipe(flatMap(toNames), map(toLowerCase), uniq);

const isNamed = (names) => pipe(toLowerCase, isIn(names));

// selectServices({ files: the changed files of the repository, directories: the ones of examples/aws })
// => ["DynamoDb"], the directories of the examples to run
export const selectServices = ({ files, directories }) =>
  pipe(files, filterOut(isIgnored), toLowerNames, (names) =>
    pipe(directories, filter(isNamed(names)))
  );
