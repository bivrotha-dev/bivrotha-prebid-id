# @bivrotha/prebid-id

> **Status: maintained, not developed.** It keeps working and gets fixes; no new features are planned.

Prebid.js user ID submodule (`bivrothaId`) that passes the Bivrotha Network ID to bidders as an EID (`source: "bivrotha.com"`, `atype: 1`), only with consent.

## Install

Not on npm yet. Build from the mirror (`npm run build` produces `dist/`) and include the module in your Prebid build, or register it at runtime:

```js
import { bivrothaIdSubmodule } from "./bivrotha-prebid-id.js";
pbjs.que.push(() =>
  pbjs.setConfig({
    userSync: { userIds: [{ name: "bivrothaId", params: { storageKey: "bv_nid" } }] },
  }),
);
```

## Consent

When GDPR applies: TCF purpose 1 is needed to read the stored id and purposes 1 and 4 to send it. Missing consent data fails closed. Outside GDPR scope (`gdprApplies: false`) the id is passed.

## Status

The id is read from `localStorage` (`bv_nid` by default). The Network-ID handoff writes it (`/v1/handoff/*` on the edge, off until the property enables it), so until then the module sends nothing.

## Documentation

- [Identity](https://bivrotha.com/docs/concepts/identity)
- [The network](https://bivrotha.com/docs/concepts/network)
- [Known issues](https://bivrotha.com/docs/known-issues)
- Changelog: https://bivrotha.com/docs/changelog

## License

Apache-2.0.

This repository is a read-only mirror of the package in the Bivrotha monorepo. Open issues [here](https://github.com/bivrotha-dev/bivrotha-prebid-id/issues/new?template=sdk.yml); changes land upstream and sync automatically.
