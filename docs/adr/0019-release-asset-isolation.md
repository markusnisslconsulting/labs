# Release asset isolation

Status: accepted

Hosting provides FTPS through the existing pipeline. A release cannot assume
SSH, symlinks or an atomic directory switch. Before changing the upload workflow,
the assembled artifact must let old and new documents load their own assets.

Store both builds under `releases/<source-sha>-<build-digest>/`. The digest covers
the copied build bytes, so distinct local builds at the same commit do not share
a directory. Stable site documents and the Storybook redirect refer to that directory.
The manifest remains outside the public root and records the release identifier,
source commit, dirty state and exact public file hashes.

The site uses relative Vite asset imports; assembly qualifies entry-document
asset references. Storybook's built files stay as they are: `/storybook/` and
`/storybook/iframe.html` redirect temporarily into the current release, keeping
query and fragment, and the relative addresses resolve there. A Storybook link
into a release that has been deleted redirects to the current one.

Stable public schema and identity files remain available at their existing URLs.

This is an artifact contract, not a claim of atomic deployment. The FTPS workflow
must upload immutable directories before stable entry documents, retain previous
directories, and restore previous entry documents on rollback.
[ADR 0020](0020-ftps-release-promotion.md) defines that workflow.
