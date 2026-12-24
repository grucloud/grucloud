/*! Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 *  SPDX-License-Identifier: MIT-0
 */

// Lambda Destinations tester, Success returns a json blob, Failure throws an error
exports.handler = async (event) => {
  var event_received_at = new Date().toISOString();
  console.log('Event received at: ' + event_received_at);
  console.log('Received event:', JSON.stringify(event, null, 2));

  if (event.Success) {
      console.log("Success");
  } else {
      console.log("Failure");
      throw new Error("Failure from event, Success = false, I am failing!");
  }
};