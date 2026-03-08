import * as core from "@actions/core";

import * as github from "@actions/github";

try {
  const nameToGreet = core.getInput("who-to-greet");
  core.info(`Hello ${nameToGreet}`);
  //get the current time and set it as a output variable
  const currentTime = new Date().toTimeString();
  core.setOutput("time", currentTime);

  // Get the JSON webhook payload for the event that triggered the workflow
  const payload = JSON.stringify(github.context.payload, undefined, 2);
  core.info(`The payload is ${payload}`);
} catch (error) {
  core.setFailed(error.message);
}
