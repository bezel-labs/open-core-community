import { readToken } from '@demo/tokens';

// This minimal demo declares only the Node runtime API it uses.
declare const process: { argv: string[] };

const tokens = new Map([['primary', '#336699']]);
const name = process.argv[2] ?? 'primary';
console.log(JSON.stringify(readToken(tokens, name)));
