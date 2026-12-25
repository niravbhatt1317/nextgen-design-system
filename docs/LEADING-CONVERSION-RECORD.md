# Leading conversion record

Every ratio line height the console wrote was converted to a fixed step on 2026-12-23 (492 lines).
This file exists so any of it can be put back.

- **The full list** is `leading-conversion-record.json`, beside this file: each line with the ratio
  it had (`was`), the pixels that ratio gave (`wasPx`) and the step written in its place (`now`).
  Paths are relative to `Functional/next-gen-ui/src` in the console; line numbers are as of the
  conversion.
- **To revert a pair**, filter the list by `size` and `was`, and write the ratio back on each line:
  `lineHeight: "20px"` becomes `lineHeight: 1.5`, and in CSS `line-height: 20px` becomes
  `line-height: 1.5`.

## 13 × 1.5 is provisional

**Nirav, 2026-12-24:** "Looks okay. But just have a track as if everyone don't like we will revert
back to its original value so also kept ref of the previous value."

|             | Before                          | Now                                |
| ----------- | ------------------------------- | ---------------------------------- |
| Written as  | `fontSize: 13, lineHeight: 1.5` | `fontSize: 13, lineHeight: "20px"` |
| Line height | 19.5px                          | 20px                               |
| Move        |                                 | +0.5px per line                    |

It is the value text in detail bands and drawers (for example the "Local" under "Secret source" in
the credential profile drawer). 85 converted lines carry it, in these files (another 20 lines with the same pair are never drawn and were left as ratios):

| File                                                       | Lines |
| ---------------------------------------------------------- | ----- |
| `features/esm/esm.css`                                     | 8     |
| `features/organizations/settings.css`                      | 6     |
| `features/roles/RoleDrawer.jsx`                            | 4     |
| `features/credential-profiles/dialogs.jsx`                 | 3     |
| `features/fleet-new/afm/screens/enroll-flow.css`           | 3     |
| `features/grants/GrantDrawer.jsx`                          | 3     |
| `features/teams/TeamDrawer.jsx`                            | 3     |
| `features/users/ProfileDrawer.jsx`                         | 3     |
| `ui/previewDrawer.css`                                     | 3     |
| `features/credential-profiles/CredentialProfileDrawer.jsx` | 2     |
| `features/credential-profiles/SecretStoreDrawer.jsx`       | 2     |
| `features/credential-profiles/atoms.jsx`                   | 2     |
| `features/credential-profiles/storeDialogs.jsx`            | 2     |
| `features/discovery-profiles/RunDrawer.jsx`                | 2     |
| `features/discovery-profiles/dialogs.jsx`                  | 2     |
| `features/esm/ItemEditorPage.jsx`                          | 2     |
| `features/organizations/overviewTab.css`                   | 2     |
| `features/service-accounts/ServiceAccountDrawer.jsx`       | 2     |
| `features/users/CsvImport.jsx`                             | 2     |
| `features/credential-profiles/credentialProfiles.css`      | 1     |
| `features/discovery-catalogue/catalogue.css`               | 1     |
| `features/discovery-profiles/ProfileDrawer.jsx`            | 1     |
| `features/discovery-profiles/ProfileWizardPage.jsx`        | 1     |
| `features/discovery-profiles/wizard/steps-common.jsx`      | 1     |
| `features/eam/ops/AlertTabs.jsx`                           | 1     |
| `features/esm/PortalPages.jsx`                             | 1     |
| `features/esm/bits.jsx`                                    | 1     |
| `features/esm/journeys/journeys.css`                       | 1     |
| `features/esm/requestDetail/EndRequestDialog.jsx`          | 1     |
| `features/esm/survey-builder.css`                          | 1     |
| `features/esm/surveys-list.css`                            | 1     |
| `features/fleet-new/afm/screens/DownloadConfig.tsx`        | 1     |
| `features/fleet-new/afm/screens/drawer/Modules.tsx`        | 1     |
| `features/fleet-new/afm/screens/drawer/kpis.css`           | 1     |
| `features/fleet-new/cfm/screens/zones/CreateZone.tsx`      | 1     |
| `features/grants/AddGrants.jsx`                            | 1     |
| `features/grants/GrantForm.jsx`                            | 1     |
| `features/iei/ssoDrawer.css`                               | 1     |
| `features/onboarding/OnboardingFrame.jsx`                  | 1     |
| `features/onboarding/WelcomePage.jsx`                      | 1     |
| `features/organizations/CreateOrgFlow.jsx`                 | 1     |
| `features/organizations/details.css`                       | 1     |
| `features/organizations/tagEditor.css`                     | 1     |
| `features/users/BulkImport.jsx`                            | 1     |
| `features/users/InviteFlows.jsx`                           | 1     |
| `pages/CompatGallery.jsx`                                  | 1     |
| `pages/LoginPage.jsx`                                      | 1     |
| `ui/typeInPicker.css`                                      | 1     |

If it is reverted, 13 × 1.5 goes back to a ratio on these 85 lines only; no other pair is affected.
