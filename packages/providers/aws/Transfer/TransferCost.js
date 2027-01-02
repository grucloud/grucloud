// What the servers cost: the hours of each protocol, whatever the number of zones
// https://aws.amazon.com/aws-transfer-family/pricing
import { map, pipe } from "riocuru";

export const serverItems = ({ Domain = "S3", Protocols = ["SFTP"] }) =>
  pipe(
    Protocols,
    map((protocol) => ({ name: protocol, hour: [protocol, Domain] }))
  );
