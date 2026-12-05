# TrackMyJob — Job Application Tracker (CPRG 303 Assignment 3)

Record every job you apply for, move it from Applied to Interview to Offer or Rejected, and see where everything stands. Everything is saved on the phone with AsyncStorage.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go. (Test delete on a phone — `Alert.alert` does nothing in the web version.)

## Libraries

Installed with `npx expo install` so the versions match the SDK:

- react-hook-form
- zod
- @hookform/resolvers
- @react-native-async-storage/async-storage

## Folder structure

```
src/
├── app/                        routes (Expo Router)
│   ├── _layout.tsx             Stack + ApplicationsProvider
│   ├── index.tsx               list, summary, filter
│   ├── new.tsx                 add an application
│   └── application/[id].tsx    edit / delete one application
├── components/
│   ├── ApplicationForm.tsx     the one form, used by new and edit
│   ├── Field.tsx               labelled TextInput with error styling
│   ├── ApplicationCard.tsx     one row in the list
│   ├── StatusBadge.tsx         coloured status label
│   ├── SummaryBar.tsx          counts per status + total
│   └── FilterBar.tsx           All / Applied / Interview / Offer / Rejected
├── constants/statuses.ts       the four statuses and their colours
├── constants/theme.ts          purple accent and background colours
├── utils/dates.ts              "Applied 12 days ago" text for the cards
├── context/ApplicationsContext.tsx   shared list + add / update / remove
├── schemas/applicationSchema.ts      Zod schema with all six cross-field rules
└── storage/applicationStorage.ts     AsyncStorage load / save
```
