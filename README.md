# Home Maintenance

A local-first maintenance record for household assets.

![Home Maintenance in the browser](docs/preview.jpg)

## MVP contract

- Add a maintained item with location, interval in days, notes, and an optional Household Inventory reference.
- Accept inventory handoffs through `maintenance://add?itemId=…&name=…&location=…`.
- Record maintenance completion with an optional note.
- Make same-day completion idempotent.
- Derive the next due date from the latest explicit completion record and configured interval.
- Open the linked inventory item again through `inventory://open?itemId=…`.
- Persist the maintenance record on-device with AsyncStorage.
- No account, analytics, ads, vendor service, predictive-failure claim, or cloud dependency.

## Boundary

Home Maintenance owns maintenance history and schedule derivation. Household Inventory owns the physical item and quantity.

## Links with other apps

Opened by other apps:

- `maintenance://add?itemId=<id>&name=<name>&location=<optional location>` starts a maintained item from Household Inventory.

Opens in other apps:

- `inventory://open?itemId=<id>` shows the linked item in Household Inventory.
- `chores://add?source=maintenance&sourceId=<id>&title=<title>&dueOn=<optional date>` starts a chore in Shared Chores.

Ids stay references: the app that an item comes from keeps owning it. In a browser the same links lead to the web versions, for example `maintenance://` to `https://st-boniface.github.io/maintenance/#`. What follows the `#` stays in the browser.

## Development

```sh
bun install
bun run start   # Expo development server
bun run verify  # tests, type check and web build
```

## License

[MIT](LICENSE)
