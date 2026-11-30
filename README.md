# @kalyx_wallet/sign-guard

Tell users what they are about to sign, in plain words, before they sign it.

`@kalyx_wallet/sign-guard` reads a wallet signature request and returns a short explanation with a risk level: `none`, `warning` or `danger`. It catches the traps drainers rely on:

- unlimited token approvals (`approve` with max amount)
- `setApprovalForAll` (control of a whole NFT collection)
- Permit / Permit2 / DAI permit signatures, unlimited or without expiry
- NFT marketplace orders (Seaport…) signed off-chain
- Sign-In with Ethereum messages whose domain does not match the site
- look-alike addresses (address poisoning)
- Solana transactions (delegations, owner changes, unknown programs)
- Bitcoin PSBTs (where the money goes, fees, inputs you do not own)

It is the engine behind the signature screen of [Kalyx Wallet](https://kalyxwallet.com), published as a standalone library so any wallet can use it.

No network calls. No keys. No UI. Pure functions, about 1,800 lines of TypeScript, 93 tests.

## Install

```sh
npm install @kalyx_wallet/sign-guard
```

## Example

```ts
import { decodeTx, explainRequest } from '@kalyx_wallet/sign-guard';

const decoded = decodeTx({ to: tx.to, value: tx.value, data: tx.data });
const e = explainRequest({ kind: 'tx', domain: 'some-dapp.xyz', decoded });

e.risk;     // 'danger'
e.title;    // 'Approval'
e.headline; // 'some-dapp.xyz asks for control of all your NFTs in the collection 0x1231…4eae.'
e.reasons;  // ['setApprovalForAll: gives control of the WHOLE NFT collection. A classic drainer technique.']
e.holdToSign; // true: ask for a deliberate gesture before signing
```

Typed data (EIP-712), personal messages, Solana and Bitcoin work the same way: see `summarizeTypedData`, `parseSiwe`, `describeSolanaTransaction`, `summarizePsbt` and the `kind` field of `ExplainInput`.

## Languages

Texts are keys (`ExplainKey`), so you can show them in any language. English is used by default. French is included:

```ts
import { explainRequest, makeTranslator, fr } from '@kalyx_wallet/sign-guard';
explainRequest({ ...input, t: makeTranslator(fr) });
```

Bring your own dictionary for other languages.

## Simulation

This library does not simulate transactions (no RPC, no API keys). If you run your own simulator (a node, Alchemy, Tenderly…), pass its result in `simulation` and the explanation will list what really leaves and enters the wallet:

```ts
explainRequest({ kind: 'tx', decoded, simulation: { source: 'node', changes, approvals } });
```

## Address poisoning

```ts
import { detectPoisoning } from '@kalyx_wallet/sign-guard';
detectPoisoning(pastedAddress, knownAddresses); // { lookalike: '0xd8dA…f8F7', … } or null
```

## What it does not do

- It does not replace a full security audit of a contract.
- It does not know every malicious contract. Pass your own reputation data through `addressRisk` and `verify`.
- A `none` risk means "nothing suspicious detected", not "guaranteed safe".

## License

Apache License 2.0. See `LICENSE` and `NOTICE`.

Copyright 2026 KALYX.
