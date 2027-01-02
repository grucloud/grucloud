import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { LocationGeofenceCollection } from "./LocationGeofenceCollection.js";
import { LocationMap } from "./LocationMap.js";
import { LocationPlaceIndex } from "./LocationPlaceIndex.js";
import { LocationRouteCalculator } from "./LocationRouteCalculator.js";
import { LocationTracker } from "./LocationTracker.js";
import { LocationTrackerAssociation } from "./LocationTrackerAssociation.js";

//  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Location.html

const GROUP = "Location";
const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    //
    LocationGeofenceCollection({}),
    LocationMap({}),
    LocationPlaceIndex({}),
    LocationRouteCalculator({}),
    LocationTracker({}),
    LocationTrackerAssociation({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
