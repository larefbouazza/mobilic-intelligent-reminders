const { spawnSync } = require("child_process");

const env = {
  ...process.env,
  BABEL_ENV: "production",
  NODE_ENV: "production"
};

const babelNode = require.resolve("@babel/node/bin/babel-node.js");
const result = spawnSync(process.execPath, [babelNode, "scripts/build.js"], {
  cwd: process.cwd(),
  env,
  stdio: "inherit"
});

if (result.error) {
  throw result.error;
}

process.exit(result.status === null ? 1 : result.status);
