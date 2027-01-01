# CHANGELOG

## Emoji Cheatsheet
- :pencil2: doc updates
- :bug: when fixing a bug
- :rocket: when making general improvements
- :white_check_mark: when adding tests
- :arrow_up: when upgrading dependencies
- :tada: when adding new features

## Version History
### v1.4.5
- :arrow_up: Update `@tak-ps/node-cot` to 14.69.0, the latest release. It comes in through `@tak-ps/etl` 11.6.0, which is the latest release and already resolved to this version, so the lockfile did not change for it. All other dependencies were already on their latest versions. `typescript` stays on 6.0.3, as `typescript-eslint` requires below 6.1.0. `npm audit` reports 0 vulnerabilities
- :arrow_up: Major version bump in this release: Node.js 24 to 26 (Docker base image `public.ecr.aws/lambda/nodejs:26` and `node-version` 26 in the GitHub workflows, `engines` still `>= 24`). The GitHub Actions were already at their latest major versions
- :pencil2: Update the licence notice in the README

### v1.4.4
- :bug: Leave `speed` and `course` out when the aircraft does not report them. They were sent as `NaN`, which CloudTAK reads as 0. Newer versions of `@tak-ps/node-cot` in CloudTAK write a 0 to the CoT, so those aircraft would have shown as stopped and heading north
- :arrow_up: Update dependencies: `@tak-ps/etl` 11.6.0, `eslint` 10.17.0, `typescript-eslint` 8.79.0 and `tsx` 4.23.18. `npm audit` reports 0 vulnerabilities
### v1.4.3
- :bug: Submit features with the `default` Output schema, so CloudTAK can style them with the layer's Field Mappings. Without a `schema`, `@tak-ps/etl` posts to the legacy `/layer/<id>/cot` endpoint, which only applies the layer's legacy Styles and ignores its Mappings. The task publishes a single unnamed Output schema, which `@tak-ps/etl` exposes as `default`. Includes the empty submissions sent when there is nothing to send
- :rocket: No Mapping is needed: features without a matching Mapping are delivered as CoT exactly as this task builds them, so a layer that does not use Styles or Mappings sees no change. Define Mappings (schema `default`, destination `CoreFeature`) to adjust styling from CloudTAK
- :white_check_mark: Test that the task publishes the submitted schema (`test/schema.test.ts`)
- :arrow_up: Update dependencies: `@tak-ps/etl` 11.4.1, `@sinclair/typebox` 0.34.52, `eslint` 10.16.0, `typescript-eslint` 8.75.0, `tsx` 4.23.15, and raise the ranges in `package.json` to match. `npm audit` reports 0 vulnerabilities, so the `npm audit --production` CI step passes. `typescript` stays on 6.0.3, as `typescript-eslint` requires below 6.1.0
### v1.4.2
- :arrow_up: Update `@tak-ps/etl` to `^11.4.0`. CloudTAK v14 requires ETLs to be on ETL-Base v11 or higher. v11 publishes Output schemas as named schemas, so this task needed no change for that, and the release also works with CloudTAK v13
- :arrow_up: Update the other dependencies within their existing ranges, which clears the `npm audit --production` findings that the deploy workflow checks
- :rocket: Remove the `glob` and `minimatch` overrides. They pinned vulnerable versions, and the updated dependencies no longer need them
### v1.4.1

- :rocket: Add rescue helicopters ZK-IXV (Gisborne - Air 1 Tairawhiti), ZK-IID (Otago Rescue Helicopter), ZK-IXA, ZK-IXC, ZK-IXR (Search And Rescue Services H145s) and ZK-HLN (Auckland Rescue Helicopter), plus Life Flight King Airs ZK-LFM, ZK-LFT, ZK-LFW and Flying Doctors King Air ZK-FDC, to `NZ-PubSafety-Aircraft.csv`. ICAO hex codes were cross-checked against the NZ CAA aircraft register
- :bug: Set the CoT `stale` (timeout) offset explicitly to 60 seconds on every submitted feature. Previously `stale` was never set, so `@tak-ps/node-cot` fell back to its own default of just 20 seconds - too aggressive for our `rate(1 minute)` default polling schedule and prone to making aircraft flicker stale between updates on a TAK client
- :arrow_up: Update GitHub Actions to releases that run on Node.js 24, clearing the Node.js 20 deprecation warnings: `actions/checkout` v7, `actions/setup-node` v7, `aws-actions/configure-aws-credentials` v6 and `docker/setup-buildx-action` v4. `aws-actions/amazon-ecr-login` v2 already runs on Node.js 24. Not yet run in CI on these versions
- :rocket: Pin the workflow runners to `ubuntu-24.04` instead of `ubuntu-latest`, so the `ubuntu-latest` migration to Ubuntu 26 (starting October 19, 2026) does not change the build environment unannounced
- :rocket: Add a .dockerignore so .git, .github, node_modules, dist, test, docs, .agents, .env*, and markdown files are kept out of the image build context

### v1.4.0

- :tada: Add `ADSBX_Include_FireFighting` option to additively include all aircraft squawking `ADSBX_FireFighting_Squawk` when `ADSBX_Filtering` is enabled, regardless of the `ADSBX_Includes` list. Without this, aircraft auto-classified as fire service via the squawk code were still dropped by filtering unless separately in `ADSBX_Includes` or below the elevation threshold

### v1.3.1

- :bug: When `ADSBX_Filtering` is enabled, always additively include aircraft squawking an emergency status, regardless of `ADSBX_Includes` or `ADSBX_Include_Below_Elevation`. Previously an emergency aircraft outside the configured filtering scope was silently dropped before ever reaching CloudTAK, even though `ADSBX_Emergency_Alert` would have flagged it had it been included

### v1.3.0

- :tada: Add `capabilities.json` manifest (validated against `@tak-ps/etl`'s `StaticCapabilitiesSchema`) describing this task's permissions, compute requirements and invocation modes, embedded in the pushed image as the `com.cloudtak.capabilities` OCI annotation via `docker buildx` in CI
- :tada: Add `ADSBX_Include_Below_Elevation` / `ADSBX_Below_Elevation_Feet` options to additively include all aircraft below a configurable altitude when `ADSBX_Filtering` is enabled, regardless of the `ADSBX_Includes` list
- :tada: Add `included` flag to output metadata, indicating whether an aircraft matched the `ADSBX_Includes` list (by ICAO hex or registration)
- :white_check_mark: Add basic test suite (`npm test`) covering the task's static config and Input/Output schemas
- :rocket: Switch to `Task.init()` for local-dev ETL_TOKEN auto-generation (no behavior change in Lambda)
- :arrow_up: Bump CI and `engines` Node version requirement to 24, matching the Dockerfile runtime and `@tak-ps/etl`'s own requirement
- :arrow_up: Update dependencies (`@tak-ps/etl` 10.13.0 → 10.18.0, `eslint` 10.9.0 → 10.10.0, `typescript-eslint` 8.67.0 → 8.70.0) and resolve all npm audit advisories (`fast-uri`, `morgan`, `qs`, `@humanfs/node`); `typescript` stays pinned to `^6.0.3` until `typescript-eslint` supports 7.x (its peer dependency currently caps at `<6.1.0`)

### v1.2.11

- :rocket: Update NZ public safety aircraft roster (add current rescue helicopters, remove deregistered aircraft, refresh station/callsign details) and sort by domain/group/registration
- :arrow_up: Update dependencies to latest and resolve npm audit advisories

### v1.0.0

- :tada: Initial Commit based on https://github.com/dfpc-coe/etl-adsbx
